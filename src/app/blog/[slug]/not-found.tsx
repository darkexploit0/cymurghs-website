import Link from "next/link";
import MenuBar from "../../MenuBar";
import Footer from "../../components/Footer";
import styles from "./post.module.css";

export default function BlogPostNotFound() {
  return (
    <div className={styles.page}>
      <MenuBar />
      <main className={styles.statusPage}>
        <div className={styles.statusInner}>
          <p className={styles.statusCode}>ARCHIVE // 404</p>
          <h1>Bu yazıyı bulamadık.</h1>
          <p>
            Yazı kaldırılmış, henüz yayınlanmamış veya adresi değişmiş olabilir.
          </p>
          <div className={styles.statusActions}>
            <Link href="/blog">Bloga dön</Link>
            <Link href="/">Ana sayfa</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
