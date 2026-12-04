import "server-only";

import sanitizeHtml from "sanitize-html";

import type {
  BlogApiErrorResponse,
  BlogCategory,
  BlogFeaturedImage,
  BlogPostCard,
  BlogPostDetail,
  BlogPostsResponse,
} from "@/lib/wordpress-types";

const DEFAULT_WORDPRESS_API_URL =
  "https://admin.cymurghs7466.com/wp-json/wp/v2";
const WORDPRESS_REQUEST_TIMEOUT_MS = 12_000;
const WORDS_PER_MINUTE = 200;

const WORDPRESS_CONTENT_TAGS = [
  "a",
  "abbr",
  "audio",
  "b",
  "blockquote",
  "br",
  "caption",
  "code",
  "col",
  "colgroup",
  "dd",
  "del",
  "details",
  "div",
  "dl",
  "dt",
  "em",
  "figcaption",
  "figure",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "i",
  "iframe",
  "img",
  "ins",
  "li",
  "mark",
  "ol",
  "p",
  "pre",
  "s",
  "small",
  "source",
  "span",
  "strong",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "tr",
  "u",
  "ul",
  "video",
] as const;

const TRUSTED_EMBED_HOSTNAMES = [
  "youtube.com",
  "www.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
  "player.vimeo.com",
];

type UnknownRecord = Record<string, unknown>;

interface WordPressFetchResult {
  data: unknown;
  headers: Headers;
}

export interface BlogPostFilters {
  page: number;
  perPage: number;
  search?: string;
  category?: number;
}

export interface PublicWordPressError {
  status: number;
  body: BlogApiErrorResponse;
}

export class WordPressApiError extends Error {
  readonly upstreamStatus: number | null;
  readonly upstreamCode: string | null;

  constructor(
    message: string,
    options: {
      upstreamStatus?: number | null;
      upstreamCode?: string | null;
      cause?: unknown;
    } = {},
  ) {
    super(message, { cause: options.cause });
    this.name = "WordPressApiError";
    this.upstreamStatus = options.upstreamStatus ?? null;
    this.upstreamCode = options.upstreamCode ?? null;
  }
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asFiniteNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function decodeCodePoint(token: string, radix: 10 | 16): string | null {
  const codePoint = Number.parseInt(token, radix);

  if (
    !Number.isInteger(codePoint) ||
    codePoint < 0 ||
    codePoint > 0x10ffff ||
    (codePoint >= 0xd800 && codePoint <= 0xdfff)
  ) {
    return null;
  }

  return String.fromCodePoint(codePoint);
}

function decodeHtmlEntities(value: string): string {
  const namedEntities: Record<string, string> = {
    amp: "&",
    apos: "'",
    gt: ">",
    hellip: "…",
    laquo: "«",
    ldquo: "“",
    lsquo: "‘",
    lt: "<",
    nbsp: " ",
    quot: '"',
    raquo: "»",
    rdquo: "”",
    rsquo: "’",
    ndash: "–",
    mdash: "—",
  };

  return value.replace(
    /&(#(?:x[0-9a-f]+|\d+)|[a-z]+);/gi,
    (entity, token: string) => {
      if (token.startsWith("#x") || token.startsWith("#X")) {
        return decodeCodePoint(token.slice(2), 16) ?? entity;
      }

      if (token.startsWith("#")) {
        return decodeCodePoint(token.slice(1), 10) ?? entity;
      }

      return namedEntities[token.toLowerCase()] ?? entity;
    },
  );
}

function toPlainText(value: unknown): string {
  const html = asString(value);

  return decodeHtmlEntities(
    html
      .replace(/<\s*br\s*\/?>/gi, " ")
      .replace(/<[^>]*>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function withSafeExternalLinkAttributes(
  tagName: string,
  attribs: Record<string, string>,
): { tagName: string; attribs: Record<string, string> } {
  const target = attribs.target?.toLowerCase();

  if (target !== "_blank") {
    return { tagName, attribs };
  }

  const relTokens = new Set(
    (attribs.rel ?? "")
      .split(/\s+/)
      .map((token) => token.toLowerCase())
      .filter(Boolean),
  );

  relTokens.add("noopener");
  relTokens.add("noreferrer");

  return {
    tagName,
    attribs: {
      ...attribs,
      target: "_blank",
      rel: Array.from(relTokens).join(" "),
    },
  };
}

function sanitizeWordPressContent(value: unknown): string {
  const html = asString(value);

  if (!html) {
    return "";
  }

  return sanitizeHtml(html, {
    allowedTags: [...WORDPRESS_CONTENT_TAGS],
    allowedAttributes: {
      "*": ["class"],
      a: ["href", "title", "target", "rel"],
      audio: ["controls", "loop", "muted", "preload", "src"],
      blockquote: ["cite"],
      col: ["span"],
      iframe: [
        "allow",
        "allowfullscreen",
        "frameborder",
        "height",
        "loading",
        "referrerpolicy",
        "src",
        "title",
        "width",
      ],
      img: [
        "alt",
        "decoding",
        "height",
        "loading",
        "sizes",
        "src",
        "srcset",
        "title",
        "width",
      ],
      li: ["value"],
      ol: ["reversed", "start", "type"],
      source: ["media", "sizes", "src", "srcset", "type"],
      td: ["colspan", "headers", "rowspan"],
      th: ["colspan", "headers", "rowspan", "scope"],
      video: [
        "controls",
        "height",
        "loop",
        "muted",
        "playsinline",
        "poster",
        "preload",
        "src",
        "width",
      ],
    },
    allowedClasses: {
      "*": [
        /^wp-/,
        /^has-/,
        /^is-style-/,
        /^language-[\w-]+$/,
        /^size-[\w-]+$/,
        /^align(?:left|right|center|wide|full)$/,
      ],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: {
      audio: ["http", "https"],
      iframe: ["http", "https"],
      img: ["http", "https"],
      source: ["http", "https"],
      video: ["http", "https"],
    },
    allowedSchemesAppliedToAttributes: [
      "cite",
      "href",
      "poster",
      "src",
    ],
    allowProtocolRelative: false,
    allowedIframeHostnames: TRUSTED_EMBED_HOSTNAMES,
    allowIframeRelativeUrls: false,
    disallowedTagsMode: "discard",
    enforceHtmlBoundary: true,
    nestingLimit: 40,
    parseStyleAttributes: false,
    transformTags: {
      a: withSafeExternalLinkAttributes,
      iframe: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          loading: "lazy",
          referrerpolicy: "strict-origin-when-cross-origin",
        },
      }),
      img: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          decoding: "async",
          loading: "lazy",
        },
      }),
    },
  });
}

function estimateReadingMinutes(contentHtml: string): number {
  const wordCount = toPlainText(contentHtml)
    .split(/\s+/)
    .filter(Boolean).length;

  return wordCount === 0
    ? 0
    : Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

function getWordPressApiBaseUrl(): string {
  const configuredUrl =
    process.env.WORDPRESS_API_URL?.trim() || DEFAULT_WORDPRESS_API_URL;

  try {
    const url = new URL(configuredUrl);
    url.hash = "";
    url.search = "";
    return url.toString().replace(/\/$/, "");
  } catch (error) {
    throw new WordPressApiError(
      "WORDPRESS_API_URL is not a valid absolute URL.",
      {
        upstreamCode: "wordpress_invalid_configuration",
        cause: error,
      },
    );
  }
}

function buildWordPressUrl(
  resource: string,
  params: Record<string, string | number | boolean | undefined>,
): URL {
  const url = new URL(
    `${getWordPressApiBaseUrl()}/${resource.replace(/^\/+/, "")}`,
  );

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });

  return url;
}

function readWordPressError(payload: unknown): {
  code: string | null;
  message: string | null;
} {
  if (!isRecord(payload)) {
    return { code: null, message: null };
  }

  return {
    code: asString(payload.code) || null,
    message: toPlainText(payload.message) || null,
  };
}

const WORDPRESS_RESPONSE_MAX_BYTES = 5 * 1024 * 1024;

async function readWordPressResponseText(response: Response): Promise<string> {
  const contentLength = Number(response.headers.get("content-length"));

  if (
    Number.isFinite(contentLength) &&
    contentLength > WORDPRESS_RESPONSE_MAX_BYTES
  ) {
    await response.body?.cancel();
    throw new WordPressApiError(
      "WordPress returned a response that exceeds the size limit.",
      { upstreamCode: "wordpress_response_too_large" },
    );
  }

  if (!response.body) {
    return "";
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      totalBytes += value.byteLength;
      if (totalBytes > WORDPRESS_RESPONSE_MAX_BYTES) {
        await reader.cancel();
        throw new WordPressApiError(
          "WordPress returned a response that exceeds the size limit.",
          { upstreamCode: "wordpress_response_too_large" },
        );
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;

  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder().decode(bytes);
}
async function fetchWordPress(
  resource: string,
  params: Record<string, string | number | boolean | undefined>,
): Promise<WordPressFetchResult> {
  const url = buildWordPressUrl(resource, params);
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    WORDPRESS_REQUEST_TIMEOUT_MS,
  );

  let response: Response;
  let responseText: string;

  try {
    response = await fetch(url, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
      redirect: "error",
      signal: controller.signal,
    });
    responseText = await readWordPressResponseText(response);
  } catch (error) {
    if (error instanceof WordPressApiError) {
      throw error;
    }

    const timedOut =
      error instanceof Error && error.name === "AbortError";

    throw new WordPressApiError(
      timedOut
        ? "The WordPress REST API request timed out."
        : "The WordPress REST API could not be reached.",
      {
        upstreamCode: timedOut
          ? "wordpress_timeout"
          : "wordpress_unreachable",
        cause: error,
      },
    );
  } finally {
    clearTimeout(timeout);
  }
  let payload: unknown = null;

  if (responseText) {
    try {
      payload = JSON.parse(responseText) as unknown;
    } catch (error) {
      if (response.ok) {
        throw new WordPressApiError(
          "WordPress returned a non-JSON response.",
          {
            upstreamStatus: response.status,
            upstreamCode: "wordpress_invalid_response",
            cause: error,
          },
        );
      }
    }
  }

  if (!response.ok) {
    const wordpressError = readWordPressError(payload);

    throw new WordPressApiError(
      wordpressError.message ||
        `WordPress REST API returned HTTP ${response.status}.`,
      {
        upstreamStatus: response.status,
        upstreamCode: wordpressError.code || "wordpress_http_error",
      },
    );
  }

  return { data: payload, headers: response.headers };
}

function mapCategory(value: unknown): BlogCategory | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = asFiniteNumber(value.id);
  const name = toPlainText(value.name);
  const slug = asString(value.slug);

  if (id === null || !name || !slug) {
    return null;
  }

  return {
    id,
    name,
    slug,
    count: asFiniteNumber(value.count) ?? 0,
  };
}

function mapFeaturedImage(value: unknown): BlogFeaturedImage | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = asFiniteNumber(value.id);
  const url = asString(value.source_url);

  if (id === null || !url) {
    return null;
  }

  const mediaDetails = isRecord(value.media_details)
    ? value.media_details
    : null;

  return {
    id,
    url,
    alt: toPlainText(value.alt_text),
    width: mediaDetails ? asFiniteNumber(mediaDetails.width) : null,
    height: mediaDetails ? asFiniteNumber(mediaDetails.height) : null,
  };
}

function mapPost(value: unknown): BlogPostCard | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = asFiniteNumber(value.id);
  const slug = asString(value.slug);

  if (id === null || !slug) {
    return null;
  }

  const title = isRecord(value.title) ? toPlainText(value.title.rendered) : "";
  const excerpt = isRecord(value.excerpt)
    ? toPlainText(value.excerpt.rendered)
    : "";
  const embedded = isRecord(value._embedded) ? value._embedded : null;
  const embeddedAuthors = embedded?.author;
  const firstAuthor =
    Array.isArray(embeddedAuthors) && isRecord(embeddedAuthors[0])
      ? embeddedAuthors[0]
      : null;
  const authorName = firstAuthor ? toPlainText(firstAuthor.name) : "";
  const termGroups = embedded?.["wp:term"];
  const categories = Array.isArray(termGroups)
    ? termGroups
        .flatMap((group) => (Array.isArray(group) ? group : []))
        .filter(
          (term) =>
            isRecord(term) &&
            (term.taxonomy === undefined || term.taxonomy === "category"),
        )
        .map(mapCategory)
        .filter((category): category is BlogCategory => category !== null)
    : [];
  const featuredMedia = embedded?.["wp:featuredmedia"];
  const featuredImage = Array.isArray(featuredMedia)
    ? mapFeaturedImage(featuredMedia[0])
    : null;

  return {
    id,
    slug,
    title: title || "Untitled",
    excerpt,
    publishedAt: asString(value.date),
    modifiedAt: asString(value.modified),
    author: authorName
      ? {
          id: firstAuthor ? asFiniteNumber(firstAuthor.id) : null,
          name: authorName,
        }
      : null,
    categories,
    featuredImage,
  };
}

function mapPostDetail(value: unknown): BlogPostDetail | null {
  const post = mapPost(value);

  if (!post || !isRecord(value)) {
    return null;
  }

  const contentHtml = sanitizeWordPressContent(
    isRecord(value.content) ? value.content.rendered : "",
  );

  return {
    ...post,
    contentHtml,
    readingMinutes: estimateReadingMinutes(contentHtml),
  };
}

function readTotal(headers: Headers, key: string, fallback: number): number {
  const parsed = Number.parseInt(headers.get(key) ?? "", 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

export async function getBlogPosts(
  filters: BlogPostFilters,
): Promise<BlogPostsResponse> {
  const { data, headers } = await fetchWordPress("posts", {
    _embed: "author,wp:featuredmedia,wp:term",
    status: "publish",
    context: "view",
    orderby: "date",
    order: "desc",
    page: filters.page,
    per_page: filters.perPage,
    search: filters.search || undefined,
    categories: filters.category,
  });

  if (!Array.isArray(data)) {
    throw new WordPressApiError(
      "WordPress returned an invalid posts payload.",
      { upstreamCode: "wordpress_invalid_response" },
    );
  }

  const posts = data
    .map(mapPost)
    .filter((post): post is BlogPostCard => post !== null);
  const total = readTotal(headers, "x-wp-total", posts.length);
  const totalPages = readTotal(
    headers,
    "x-wp-totalpages",
    total === 0 ? 0 : Math.ceil(total / filters.perPage),
  );

  return {
    posts,
    pagination: {
      page: filters.page,
      perPage: filters.perPage,
      total,
      totalPages,
    },
  };
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPostDetail | null> {
  const normalizedSlug = slug.trim();

  if (!normalizedSlug) {
    return null;
  }

  const { data } = await fetchWordPress("posts", {
    _embed: "author,wp:featuredmedia,wp:term",
    status: "publish",
    context: "view",
    slug: normalizedSlug,
    per_page: 1,
  });

  if (!Array.isArray(data)) {
    throw new WordPressApiError(
      "WordPress returned an invalid post payload.",
      { upstreamCode: "wordpress_invalid_response" },
    );
  }

  if (data.length === 0) {
    return null;
  }

  const post = mapPostDetail(data[0]);

  if (!post) {
    throw new WordPressApiError(
      "WordPress returned an invalid post payload.",
      { upstreamCode: "wordpress_invalid_response" },
    );
  }

  return post;
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  const { data } = await fetchWordPress("categories", {
    context: "view",
    hide_empty: true,
    orderby: "name",
    order: "asc",
    per_page: 100,
  });

  if (!Array.isArray(data)) {
    throw new WordPressApiError(
      "WordPress returned an invalid categories payload.",
      { upstreamCode: "wordpress_invalid_response" },
    );
  }

  return data
    .map(mapCategory)
    .filter((category): category is BlogCategory => category !== null);
}

export function getPublicWordPressError(
  error: unknown,
): PublicWordPressError {
  if (!(error instanceof WordPressApiError)) {
    return {
      status: 500,
      body: {
        error: {
          code: "internal_error",
          message: "İçerik yüklenirken beklenmeyen bir hata oluştu.",
        },
      },
    };
  }

  if (error.upstreamStatus === 404) {
    return {
      status: 404,
      body: {
        error: {
          code: "content_source_not_found",
          message:
            "Blog veri kaynağı bulunamadı; sunucu yapılandırmasını kontrol edin.",
        },
      },
    };
  }

  if (error.upstreamStatus === 400) {
    return {
      status: 400,
      body: {
        error: {
          code: "content_bad_request",
          message: "İçerik servisi isteği kabul etmedi.",
        },
      },
    };
  }

  return {
    status: 502,
    body: {
      error: {
        code: "content_unavailable",
        message: "İçerik servisi şu anda kullanılamıyor.",
      },
    },
  };
}


