import type { Metadata } from "next";
import Page from "../../caliper/page";
import { createPageMetadata } from "@/lib/site";

const localizedMetadata: Record<"en" | "zh", Metadata> = {
  en: createPageMetadata(
    "Caliper Robot | Cymurghs FRC 7466",
    "Explore Caliper, the competition robot built by Cymurghs FRC Team 7466, including its drive, vision, climbing, and shooter systems.",
    "/caliper",
    "en",
  ),
  zh: createPageMetadata(
    "Caliper 机器人 | Cymurghs FRC 7466",
    "了解 Cymurghs FRC 7466 团队打造的 Caliper 竞赛机器人及其驱动、视觉、攀爬与发射系统。",
    "/caliper",
    "zh",
  ),
};

export async function generateMetadata({ params }: { params: Promise<{ locale: "en" | "zh" }> }) {
  return localizedMetadata[(await params).locale];
}

export default function LocalizedPage() {
  return <Page />;
}
