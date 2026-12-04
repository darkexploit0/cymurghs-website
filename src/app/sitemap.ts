import type { MetadataRoute } from "next";
import { SITE_URL, localizedPath, type SiteLocale } from "@/lib/site";
import { getBlogPosts } from "@/lib/wordpress";

export const dynamic = "force-dynamic";

const staticPaths = ["/", "/about", "/caliper", "/blog", "/services", "/awards", "/contact"];
const POSTS_PER_PAGE = 100;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales: SiteLocale[] = ["tr", "en", "zh"];
  const pages: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    alternates: {
      languages: Object.fromEntries(
        locales.map((locale) => [locale, new URL(localizedPath(path, locale), SITE_URL).toString()]),
      ),
    },
  }));

  try {
    const firstPage = await getBlogPosts({ page: 1, perPage: POSTS_PER_PAGE });
    const posts = [...firstPage.posts];

    for (let page = 2; page <= firstPage.pagination.totalPages; page += 5) {
      const pageNumbers = Array.from(
        { length: Math.min(5, firstPage.pagination.totalPages - page + 1) },
        (_, index) => page + index,
      );
      const pageResults = await Promise.all(
        pageNumbers.map((pageNumber) =>
          getBlogPosts({ page: pageNumber, perPage: POSTS_PER_PAGE }),
        ),
      );
      posts.push(...pageResults.flatMap((result) => result.posts));
    }

    pages.push(
      ...posts.map((post) => ({
        url: new URL(`/blog/${encodeURIComponent(post.slug)}`, SITE_URL).toString(),
        ...(post.modifiedAt && Number.isFinite(Date.parse(post.modifiedAt))
          ? { lastModified: new Date(post.modifiedAt) }
          : {}),
      })),
    );
  } catch {
    // Keep public site pages discoverable if WordPress is temporarily unavailable.
  }

  return pages;
}
