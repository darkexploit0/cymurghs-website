import type { Metadata } from "next";
import Page from "../../awards/page";
import { createPageMetadata } from "@/lib/site";

const localizedMetadata: Record<"en" | "zh", Metadata> = {
  en: createPageMetadata(
    "Awards and Achievements | Cymurghs FRC Team 7466",
    "Explore Cymurghs FRC Team 7466 awards, finalist honors, and engineering achievements at FIRST competitions.",
    "/awards",
    "en",
  ),
  zh: createPageMetadata(
    "奖项与成就 | Cymurghs FRC 7466",
    "了解 Cymurghs FRC 7466 团队在 FIRST 赛事中的奖项、入围荣誉与工程成就。",
    "/awards",
    "zh",
  ),
};

export async function generateMetadata({ params }: { params: Promise<{ locale: "en" | "zh" }> }) {
  return localizedMetadata[(await params).locale];
}

export default function LocalizedPage() {
  return <Page />;
}
