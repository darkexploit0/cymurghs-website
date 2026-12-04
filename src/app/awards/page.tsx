import { createPageMetadata } from "@/lib/site";
import AwardsPageContent from "./AwardsPageContent";

export const metadata = createPageMetadata(
  "Cymurghs FRC 7466 Ödülleri ve Başarıları",
  "Cymurghs FRC 7466 takımının FIRST yarışmalarındaki ödüllerini, finalistliklerini ve mühendislik başarılarını inceleyin.",
  "/awards",
);

export default function AwardsPage() {
  return <AwardsPageContent />;
}
