import type { Metadata } from "next";
import Page from "../../contact/page";
import { createPageMetadata } from "@/lib/site";

const localizedMetadata: Record<"en" | "zh", Metadata> = {
  en: createPageMetadata(
    "Contact Cymurghs FRC Team 7466",
    "Contact Cymurghs FRC Team 7466 about robotics, STEM projects, events, and collaboration.",
    "/contact",
    "en",
  ),
  zh: createPageMetadata(
    "联系 Cymurghs FRC 7466 团队",
    "联系 Cymurghs FRC 7466 团队，了解机器人、STEM 项目、活动与合作事宜。",
    "/contact",
    "zh",
  ),
};

export async function generateMetadata({ params }: { params: Promise<{ locale: "en" | "zh" }> }) {
  return localizedMetadata[(await params).locale];
}

export default function LocalizedPage() {
  return <Page />;
}
