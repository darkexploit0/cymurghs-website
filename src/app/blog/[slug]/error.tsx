"use client";

import Link from "next/link";
import MenuBar from "../../MenuBar";
import Footer from "../../components/Footer";
import styles from "./post.module.css";

export default function BlogPostError({ reset }: { reset: () => void }) {
  return (
    <div className={styles.page}>
      <MenuBar />
      <main className={styles.statusPage}>
        <div className={styles.statusInner}>
          <p className={styles.statusCode}>CONNECTION // 503</p>
          <h1>Yazı şu anda açılamıyor.</h1>
          <p>
            İçerik sunucusuna ulaşırken geçici bir sorun oluştu. Biraz sonra tekrar
            deneyebilirsin.
          </p>
          <div className={styles.statusActions}>
            <button type="button" onClick={reset}>
              Tekrar dene
            </button>
            <Link href="/blog">Bloga dön</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
