import { createPageMetadata } from "@/lib/site";
import AboutPageShell from "./components/AboutPageShell";
import AboutStory from "./components/AboutStory";

export const metadata = createPageMetadata(
  "Cymurghs FRC 7466 Hakkında",
  "FRC robot takımı 7466 Cymurghs'ün hikâyesini, takım vizyonunu, mühendislik çalışmalarını ve STEM projelerini keşfedin.",
  "/about",
);

export default function AboutPage() {
  return (
    <AboutPageShell>
      <AboutStory />
    </AboutPageShell>
  );
}
