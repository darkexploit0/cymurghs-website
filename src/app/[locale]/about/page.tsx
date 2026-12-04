import type { Metadata } from "next";
import Page from "../../about/page";
import { createPageMetadata } from "@/lib/site";

const localizedMetadata: Record<"en" | "zh", Metadata> = {
  en: createPageMetadata(
    "About Cymurghs FRC Team 7466",
    "Learn about Cymurghs FRC Team 7466, our independent robotics team, mission, achievements, and STEM outreach.",
    "/about",
    "en",
  ),
  zh: createPageMetadata(
    "关于 Cymurghs FRC 7466 团队",
    "了解 Cymurghs FRC 7466 独立机器人团队、团队使命、成果与 STEM 教育活动。",
    "/about",
    "zh",
  ),
};

export async function generateMetadata({ params }: { params: Promise<{ locale: "en" | "zh" }> }) {
  return localizedMetadata[(await params).locale];
}

export default function LocalizedPage() {
  return <Page />;
}
