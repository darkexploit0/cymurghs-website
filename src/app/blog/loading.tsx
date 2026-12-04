import MenuBar from "../MenuBar";
import styles from "./blog.module.css";

export default function BlogLoading() {
  return (
    <main className={styles.page}>
      <div className={styles.routeLoading} role="status" aria-live="polite">
        <span>CYMURGHS // BLOG</span>
        <p>Yazılar hazırlanıyor…</p>
      </div>
    </main>
  );
}

