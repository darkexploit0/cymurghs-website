"use client";

import { useEffect } from "react";
import MenuBar from "../MenuBar";
import styles from "./blog.module.css";

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={styles.page}>
      <div className={styles.routeError} role="alert">
        <span>CYMURGHS // BLOG</span>
        <h1>Sayfa yüklenemedi.</h1>
        <p>Kısa süreli bir sorun oluştu. Yeniden deneyebilirsin.</p>
        <button type="button" onClick={reset}>
          Tekrar dene
        </button>
      </div>
    </main>
  );
}

