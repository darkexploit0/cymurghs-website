import { createPageMetadata } from "@/lib/site";
import MenuBar from "../MenuBar";
import Footer from "../components/Footer";
import BlogExplorer from "./components/BlogExplorer";
import styles from "./blog.module.css";
import { getBlogPosts } from "@/lib/wordpress";

export const dynamic = "force-dynamic";

export const metadata = createPageMetadata(
  "Cymurghs FRC 7466 Blog",
  "Cymurghs FRC robot takımı 7466'dan robotik, FIRST yarışmaları, STEM projeleri ve takım yaşamı üzerine haberler.",
  "/blog",
);

export default async function BlogPage() {
  let initialData = null;
  try {
    initialData = await getBlogPosts({ page: 1, perPage: 9 });
  } catch {
    // The client-side retry UI remains available while the CMS is unavailable.
  }

  return (
    <div className={styles.page}>
      <MenuBar />
      <main>
        <BlogExplorer initialData={initialData} />
      </main>
      <Footer />
    </div>
  );
}
