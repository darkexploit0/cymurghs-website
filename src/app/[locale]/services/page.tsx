import type { Metadata } from "next";
import Page from "../../services/page";
import { createPageMetadata } from "@/lib/site";

const localizedMetadata: Record<"en" | "zh", Metadata> = {
  en: createPageMetadata(
    "Robotics and STEM Programs | Cymurghs FRC 7466",
    "Explore Cymurghs 7466 robotics workshops, STEM and FIRST talks, FLL mentoring, and community outreach projects.",
    "/services",
    "en",
  ),
  zh: createPageMetadata(
    "机器人与 STEM 项目 | Cymurghs FRC 7466",
    "了解 Cymurghs 7466 的机器人培训、STEM 与 FIRST 讲座、FLL 指导和社区项目。",
    "/services",
    "zh",
  ),
};

export async function generateMetadata({ params }: { params: Promise<{ locale: "en" | "zh" }> }) {
  return localizedMetadata[(await params).locale];
}

export default function LocalizedPage() {
  return <Page />;
}
