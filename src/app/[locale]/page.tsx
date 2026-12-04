import type { Metadata } from "next";
import HomePage from "../page";
import { createPageMetadata } from "@/lib/site";

const localizedMetadata: Record<"en" | "zh", Metadata> = {
  en: createPageMetadata(
    "FRC Team 7466 Cymurghs | Robotics for Everyone",
    "Meet Cymurghs, FRC Team 7466: an independent robotics team from Türkiye bringing robotics and STEM education to young people.",
    "/",
    "en",
  ),
  zh: createPageMetadata(
    "FRC 机器人团队 7466 Cymurghs | 人人皆可参与机器人",
    "了解 Cymurghs FRC 7466 机器人团队：来自土耳其的独立团队，致力于机器人与 STEM 教育。",
    "/",
    "zh",
  ),
};

export async function generateMetadata({ params }: { params: Promise<{ locale: "en" | "zh" }> }) {
  return localizedMetadata[(await params).locale];
}

export default function LocalizedHomePage() {
  return <HomePage />;
}
