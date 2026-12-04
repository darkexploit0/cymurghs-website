import { createPageMetadata } from "@/lib/site";
import ServicesPageContent from "./ServicesPageContent";

export const metadata = createPageMetadata(
  "Cymurghs FRC 7466 Robotik ve STEM Çalışmaları",
  "Cymurghs 7466'nın robotik eğitimleri, STEM ve FIRST konferansları, FLL mentorlugu ve toplumsal erişim projelerini keşfedin.",
  "/services",
);

export default function ServicesPage() {
  return <ServicesPageContent />;
}
