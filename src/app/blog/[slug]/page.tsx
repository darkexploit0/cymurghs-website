import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getBlogPostBySlug } from "@/lib/wordpress";
import BlogPostContent from "./BlogPostContent";
import { SITE_URL } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

const getPost = cache((slug: string) => getBlogPostBySlug(slug));

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getPost(slug);

    if (!post) {
      return {
        title: "Yazı bulunamadı | Cymurghs",
        robots: { index: false, follow: false },
      };
    }

    const description =
      post.excerpt ||
      "Cymurghs takımından robotik, turnuvalar ve ekip kültürü üzerine notlar.";

    return {
      title: `${post.title} | Cymurghs`,
      alternates: { canonical: new URL(`/blog/${encodeURIComponent(post.slug)}`, SITE_URL).toString() },
      description,
      twitter: {
        card: post.featuredImage ? "summary_large_image" : "summary",
        title: post.title,
        description,
        images: [post.featuredImage?.url || "/twitter-image"],
      },
      openGraph: {
        type: "article",
        title: post.title,
        url: new URL(`/blog/${encodeURIComponent(post.slug)}`, SITE_URL).toString(),
        description,
        publishedTime: post.publishedAt || undefined,
        modifiedTime: post.modifiedAt || undefined,
        authors: post.author ? [post.author.name] : undefined,
        images: post.featuredImage
          ? [
              {
                url: post.featuredImage.url,
                width: post.featuredImage.width ?? undefined,
                height: post.featuredImage.height ?? undefined,
                alt: post.featuredImage.alt || post.title,
              },
            ]
          : [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cymurghs FRC Team 7466" }],
      },
    };
  } catch {
    return {
      title: "Blog yazısı | Cymurghs",
      description: "Cymurghs takımından son haberler ve saha notları.",
    };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.publishedAt || undefined,
    dateModified: post.modifiedAt || post.publishedAt || undefined,
    author: post.author ? { "@type": "Person", name: post.author.name } : undefined,
    image: post.featuredImage?.url || undefined,
    mainEntityOfPage: new URL(`/blog/${encodeURIComponent(post.slug)}`, SITE_URL).toString(),
    publisher: { "@type": "Organization", name: "Team Cymurghs", url: SITE_URL },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BlogPostContent post={post} />
    </>
  );
}
