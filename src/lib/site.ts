import type { Metadata } from "next";

export const SITE_URL = "https://www.cymurghs7466.com";

export type SiteLocale = "tr" | "en" | "zh";

export function localizedPath(pathname: string, locale: SiteLocale): string {
  const hashIndex = pathname.indexOf("#");
  const queryIndex = pathname.indexOf("?");
  const suffixIndex = [hashIndex, queryIndex].filter((value) => value >= 0).sort((a, b) => a - b)[0] ?? pathname.length;
  const path = pathname.slice(0, suffixIndex) || "/";
  const suffix = pathname.slice(suffixIndex);
  const unprefixed = path.replace(/^\/(en|zh)(?=\/|$)/, "") || "/";
  if (locale !== "tr" && /^\/blog\/[^/]+/.test(unprefixed)) return `/${locale}/blog${suffix}`;
  const localized = locale === "tr" ? unprefixed : `/${locale}${unprefixed === "/" ? "" : unprefixed}`;
  return `${localized}${suffix}`;
}

export function createPageMetadata(
  title: string,
  description: string,
  pathname: string,
  locale: SiteLocale = "tr",
): Metadata {
  const localizedPathname = locale === "tr" ? pathname : `/${locale}${pathname === "/" ? "" : pathname}`;
  const url = new URL(localizedPathname, SITE_URL).toString();
  const routePath = pathname === "/" ? "" : pathname;

  const socialTitle = title.toLocaleLowerCase().includes("cymurghs")
    ? title
    : `${title} | Cymurghs`;

  return {
    title: socialTitle,
    description,
    alternates: {
      canonical: url,
      languages: {
        tr: new URL(routePath || "/", SITE_URL).toString(),
        en: new URL(`/en${routePath}`, SITE_URL).toString(),
        zh: new URL(`/zh${routePath}`, SITE_URL).toString(),
        "x-default": new URL(routePath || "/", SITE_URL).toString(),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : locale === "zh" ? "zh_CN" : "en_US",
      siteName: "Cymurghs",
      title: socialTitle,
      description,
      url,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cymurghs FRC Team 7466" }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}
