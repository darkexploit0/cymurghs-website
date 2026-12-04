"use client";

import Link from "next/link";
import MenuBar from "../../MenuBar";
import Footer from "../../components/Footer";
import { useLanguage } from "../../components/LanguageContext";
import { pageTranslations } from "../../components/pageTranslations";
import type { BlogPostDetail } from "@/lib/wordpress-types";
import styles from "./post.module.css";

export default function BlogPostContent({ post }: { post: BlogPostDetail }) {
  const { lang } = useLanguage();
  const copy = pageTranslations[lang].blog;
  const date = new Date(post.publishedAt);
  const formattedDate = Number.isNaN(date.getTime())
    ? copy.dateFallback
    : new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : lang === "zh" ? "zh-CN" : "en-US", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }).format(date);

  return (
    <div className={styles.page}>
      <MenuBar />
      <main>
        <header className={styles.hero}>
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.heroInner}>
            <Link className={styles.backLink} href="/blog">
              <span aria-hidden="true">←</span>{copy.backToAll}
            </Link>
            <div className={styles.categories} aria-label={copy.postCategories}>
              {post.categories.map((category) => <span key={category.id}>{category.name}</span>)}
            </div>
            <h1>{post.title}</h1>
            {post.excerpt ? <p className={styles.excerpt}>{post.excerpt}</p> : null}
            <div className={styles.meta}>
              <div><span>{copy.published}</span><time dateTime={post.publishedAt}>{formattedDate}</time></div>
              {post.author ? <div><span>{copy.author}</span><strong>{post.author.name}</strong></div> : null}
              <div><span>{copy.readingTime}</span><strong>{post.readingMinutes} {copy.minutes}</strong></div>
            </div>
          </div>
        </header>
        {post.featuredImage ? (
          <figure className={styles.cover}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.featuredImage.url} alt={post.featuredImage.alt || post.title}
              width={post.featuredImage.width ?? undefined} height={post.featuredImage.height ?? undefined} />
            <span aria-hidden="true">CYMURGHS // JOURNAL</span>
          </figure>
        ) : null}
        <section className={styles.articleSection} aria-label={copy.articleAria}>
          <aside className={styles.rail} aria-hidden="true"><span>{copy.article}</span><i /><span>{String(post.id).padStart(3, "0")}</span></aside>
          {post.contentHtml ? (
            <article className={styles.prose} dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          ) : (
            <div className={`${styles.prose} ${styles.emptyContent}`}><p>{copy.contentEmpty}</p></div>
          )}
        </section>
        <nav className={styles.articleEnd} aria-label={copy.navigation}>
          <p>CYMURGHS // BLOG</p>
          <Link href="/blog"><span>{copy.exploreOther}</span><i aria-hidden="true">→</i></Link>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
