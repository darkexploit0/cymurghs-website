import type { Metadata } from "next";
import Page from "../../blog/page";
import { createPageMetadata } from "@/lib/site";

const localizedMetadata: Record<"en" | "zh", Metadata> = {
  en: createPageMetadata(
    "Cymurghs FRC 7466 Blog",
    "Stories and updates from Cymurghs FRC Team 7466: robotics, FIRST competitions, STEM outreach, and team life.",
    "/blog",
    "en",
  ),
  zh: createPageMetadata(
    "Cymurghs FRC 7466 博客",
    "阅读 Cymurghs FRC 7466 团队关于机器人、FIRST 赛事、STEM 教育与团队生活的动态。",
    "/blog",
    "zh",
  ),
};

export async function generateMetadata({ params }: { params: Promise<{ locale: "en" | "zh" }> }) {
  return localizedMetadata[(await params).locale];
}

export default function LocalizedPage() {
  return <Page />;
}
