import { notFound } from "next/navigation";
import { LanguageProvider, type Lang } from "../components/LanguageContext";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "zh" }];
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "zh") notFound();

  return <LanguageProvider initialLang={locale as Lang}><div lang={locale}>{children}</div></LanguageProvider>;
}
