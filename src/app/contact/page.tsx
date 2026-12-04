import { createPageMetadata } from "@/lib/site";
import ContactPageContent from "./ContactPageContent";

export const metadata = createPageMetadata(
  "Cymurghs FRC 7466 İletişim",
  "Cymurghs FRC robot takımı 7466 ile robotik, STEM projeleri, etkinlikler ve iş birlikleri hakkında iletişime geçin.",
  "/contact",
);

export default function ContactPage() {
  return <ContactPageContent />;
}
