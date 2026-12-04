"use client";

import {
  useEffect,
  useId,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import type {
  BlogApiErrorResponse,
  BlogCategoriesResponse,
  BlogCategory,
  BlogPostCard,
  BlogPostsResponse,
} from "@/lib/wordpress-types";
import styles from "../blog.module.css";
import { useLanguage } from "../../components/LanguageContext";
import { pageTranslations } from "../../components/pageTranslations";

const POSTS_PER_PAGE = 9;

function formatDate(value: string, lang: "tr" | "en" | "zh", fallback: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return fallback;

  return new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : lang === "zh" ? "zh-CN" : "en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function PostSkeleton() {
  return (
    <article className={`${styles.card} ${styles.skeletonCard}`} aria-hidden="true">
      <div className={`${styles.cardMedia} ${styles.skeleton}`} />
      <div className={styles.cardBody}>
        <div className={`${styles.skeletonLine} ${styles.skeletonShort}`} />
        <div className={`${styles.skeletonLine} ${styles.skeletonTitle}`} />
        <div className={styles.skeletonLine} />
        <div className={`${styles.skeletonLine} ${styles.skeletonMedium}`} />
      </div>
    </article>
  );
}

function BlogCard({ post, index }: { post: BlogPostCard; index: number }) {
  const { lang } = useLanguage();
  const copy = pageTranslations[lang].blog;
  const postHref = `/blog/${encodeURIComponent(post.slug)}`;

  return (
    <article className={styles.card}>
      <Link
        className={styles.cardMedia}
        href={postHref}
        aria-label={`${post.title} — ${copy.postAria}`}
      >
        {post.featuredImage?.url ? (
          // WordPress alan adı kurulumdan kuruluma değiştiği için düz img kullanılıyor.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.featuredImage.url}
            alt={post.featuredImage.alt || ""}
            width={post.featuredImage.width ?? undefined}
            height={post.featuredImage.height ?? undefined}
            loading={index === 0 ? "eager" : "lazy"}
          />
        ) : (
          <span className={styles.imageFallback} aria-hidden="true">
            <span>CYM</span>
          </span>
        )}
        <span className={styles.cardIndex}>{String(index + 1).padStart(2, "0")}</span>
      </Link>

      <div className={styles.cardBody}>
        <div className={styles.cardMeta}>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, lang, copy.dateFallback)}</time>
          {post.author ? <span>{post.author.name}</span> : null}
        </div>

        <h2>
          <Link href={postHref}>{post.title}</Link>
        </h2>

        {post.excerpt ? <p>{post.excerpt}</p> : null}

        <div className={styles.cardFooter}>
          <div className={styles.cardCategories} aria-label={copy.postCategories}>
            {post.categories.slice(0, 3).map((category) => (
              <span key={category.id}>{category.name}</span>
            ))}
          </div>

          <Link className={styles.readMore} href={postHref}>
            {copy.readMore}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function BlogExplorer({ initialData }: { initialData?: BlogPostsResponse | null }) {
  const { lang } = useLanguage();
  const copy = pageTranslations[lang].blog;
  const searchId = useId();
  const [posts, setPosts] = useState<BlogPostCard[]>(initialData?.posts ?? []);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [page, setPage] = useState(initialData?.pagination.page ?? 1);
  const [pagination, setPagination] = useState(initialData?.pagination ?? { page: 1, totalPages: 1, total: 0 });
  const [isLoading, setIsLoading] = useState(!initialData);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoriesError, setCategoriesError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const activeCategoryName = useMemo(
    () => categories.find((category) => category.id === selectedCategory)?.name,
    [categories, selectedCategory]
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      setIsCategoriesLoading(true);
      setCategoriesError(false);

      try {
        const response = await fetch("/api/blog/categories", {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) throw new Error("Kategoriler alınamadı.");

        const data = (await response.json()) as BlogCategoriesResponse;
        setCategories(Array.isArray(data.categories) ? data.categories : []);
      } catch (requestError) {
        if (requestError instanceof DOMException && requestError.name === "AbortError") return;
        setCategoriesError(true);
      } finally {
        if (!controller.signal.aborted) setIsCategoriesLoading(false);
      }
    }

    void loadCategories();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (initialData && page === initialData.pagination.page && !activeSearch && selectedCategory === null && retryKey === 0) {
      return;
    }

    const controller = new AbortController();

    async function loadPosts() {
      setIsLoading(true);
      setError("");

      const query = new URLSearchParams({
        page: String(page),
        per_page: String(POSTS_PER_PAGE),
      });

      if (activeSearch) query.set("search", activeSearch);
      if (selectedCategory !== null) query.set("category", String(selectedCategory));

      try {
        const response = await fetch(`/api/blog/posts?${query.toString()}`, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as BlogApiErrorResponse | null;
          throw new Error(payload?.error.message || "blog-error");
        }

        const data = (await response.json()) as BlogPostsResponse;
        setPosts(Array.isArray(data.posts) ? data.posts : []);
        setPagination({
          page: data.pagination?.page || page,
          totalPages: Math.max(1, data.pagination?.totalPages || 1),
          total: Math.max(0, data.pagination?.total || 0),
        });
      } catch (requestError) {
        if (requestError instanceof DOMException && requestError.name === "AbortError") return;
        setPosts([]);
        setError(
          requestError instanceof Error
            ? requestError.message
            : "blog-error"
        );
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadPosts();
    return () => controller.abort();
  }, [activeSearch, initialData, page, retryKey, selectedCategory]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setActiveSearch(searchInput.trim());
  }

  function chooseCategory(categoryId: number | null) {
    setPage(1);
    setSelectedCategory(categoryId);
  }

  function clearFilters() {
    setSearchInput("");
    setActiveSearch("");
    setSelectedCategory(null);
    setPage(1);
  }

  function changePage(nextPage: number) {
    setPage(nextPage);
    window.requestAnimationFrame(() => {
      document.getElementById("blog-results")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });
  }

  const hasFilters = Boolean(activeSearch || selectedCategory !== null);

  return (
    <>
      <section className={styles.hero} aria-labelledby="blog-title">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>{copy.heroEyebrow}</p>
          <h1 id="blog-title">
            {copy.titleFirst}
            <span>{copy.titleSecond}</span>
          </h1>
          <p className={styles.heroLead}>{copy.heroLead}</p>
        </div>
        <div className={styles.heroCounter} aria-hidden="true">
          <span>01</span>
          <i />
          <span>{copy.journal}</span>
        </div>
      </section>

      <section id="blog-results" className={styles.content} aria-labelledby="articles-heading">
        <div className={styles.contentInner}>
          <div className={styles.sectionIntro}>
            <div>
              <p className={styles.eyebrow}>{copy.recentEyebrow}</p>
              <h2 id="articles-heading">{copy.sectionTitle}</h2>
            </div>
            <p>
              {isLoading
                ? copy.loadingCount
                : copy.countTemplate.replace("{count}", String(pagination.total)).replace("{result}", hasFilters ? copy.filtered : copy.archived)}
            </p>
          </div>

          <div className={styles.filterPanel}>
            <form className={styles.searchForm} onSubmit={handleSearch} role="search">
              <label htmlFor={searchId}>{copy.searchLabel}</label>
              <div className={styles.searchControl}>
                <span aria-hidden="true">⌕</span>
                <input
                  id={searchId}
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder={copy.searchPlaceholder}
                  autoComplete="off"
                />
                <button type="submit">{copy.searchButton}</button>
              </div>
            </form>

            <div className={styles.categoryArea}>
              <div className={styles.categoryHeading}>
                <span>{copy.categories}</span>
                {hasFilters ? (
                  <button type="button" onClick={clearFilters}>
                    Filtreleri temizle
                  </button>
                ) : null}
              </div>

              <div className={styles.categoryList} aria-label={copy.categoryAria}>
                <button
                  type="button"
                  className={selectedCategory === null ? styles.activeCategory : ""}
                  aria-pressed={selectedCategory === null}
                  onClick={() => chooseCategory(null)}
                >
                  {copy.all}
                </button>

                {isCategoriesLoading
                  ? [1, 2, 3].map((item) => (
                      <span key={item} className={styles.categorySkeleton} aria-hidden="true" />
                    ))
                  : categories.map((category) => (
                      <button
                        type="button"
                        key={category.id}
                        className={
                          selectedCategory === category.id ? styles.activeCategory : ""
                        }
                        aria-pressed={selectedCategory === category.id}
                        onClick={() => chooseCategory(category.id)}
                      >
                        {category.name}
                        {typeof category.count === "number" ? <small>{category.count}</small> : null}
                      </button>
                    ))}
              </div>

              {categoriesError ? (
                <p className={styles.categoryError} role="status">
                  {copy.categoryError}
                </p>
              ) : null}
            </div>
          </div>

          <div className={styles.resultsStatus} aria-live="polite">
            {activeSearch ? <span>{copy.searchStatus} “{activeSearch}”</span> : null}
            {activeCategoryName ? <span>{copy.categoryStatus} {activeCategoryName}</span> : null}
          </div>

          {isLoading ? (
            <div className={styles.grid} aria-label={copy.loadingPosts} aria-busy="true">
              {Array.from({ length: 6 }, (_, index) => (
                <PostSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            <div className={styles.messagePanel} role="alert">
              <span className={styles.messageCode}>CONNECTION // 503</span>
              <h3>{copy.connection}</h3>
              <p>{copy.connectionDescription}</p>
              <button type="button" onClick={() => setRetryKey((value) => value + 1)}>
                Tekrar dene
              </button>
            </div>
          ) : posts.length === 0 ? (
            <div className={styles.messagePanel}>
              <span className={styles.messageCode}>ARCHIVE // 000</span>
              <h3>{copy.empty}</h3>
              <p>{copy.emptyDescription}</p>
              {hasFilters ? (
                <button type="button" onClick={clearFilters}>
                  {copy.showAll}
                </button>
              ) : null}
            </div>
          ) : (
            <div className={styles.grid}>
              {posts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          )}

          {!isLoading && !error && posts.length > 0 && pagination.totalPages > 1 ? (
            <nav className={styles.pagination} aria-label={copy.pages}>
              <button
                type="button"
                onClick={() => changePage(page - 1)}
                disabled={page <= 1}
              >
                <span aria-hidden="true">←</span>
                {copy.previous}
              </button>
              <p aria-live="polite">
                <strong>{pagination.page}</strong>
                <span>/</span>
                {pagination.totalPages}
              </p>
              <button
                type="button"
                onClick={() => changePage(page + 1)}
                disabled={page >= pagination.totalPages}
              >
                {copy.next}
                <span aria-hidden="true">→</span>
              </button>
            </nav>
          ) : null}
        </div>
      </section>
    </>
  );
}
