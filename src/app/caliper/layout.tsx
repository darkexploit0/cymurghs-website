import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata(
  "Caliper FRC Robotu | Cymurghs 7466",
  "Cymurghs FRC 7466 robot takımı tarafından geliştirilen Caliper yarışma robotunu ve mühendislik sistemlerini keşfedin.",
  "/caliper",
);

export default function CaliperLayout({ children }: { children: React.ReactNode }) {
  return children;
}
