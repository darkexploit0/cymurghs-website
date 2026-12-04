"use client";

import Link from "next/link";
import MenuBar from "./MenuBar";
import Footer from "./components/Footer";
import { useLanguage } from "./components/LanguageContext";
import styles from "./not-found.module.css";

const messages = {
  tr: {
    eyebrow: "404 // ROTA BULUNAMADI",
    title: "Bu sayfa burada değil.",
    description: "Adres değişmiş ya da artık kullanılmıyor olabilir.",
    action: "Ana sayfaya dön",
  },
  en: {
    eyebrow: "404 // ROUTE NOT FOUND",
    title: "This page isn’t here.",
    description: "The address may have changed or is no longer available.",
    action: "Back to home",
  },
  zh: {
    eyebrow: "404 // 页面未找到",
    title: "这里没有这个页面。",
    description: "此地址可能已更改或不再可用。",
    action: "返回首页",
  },
} as const;

export default function NotFound() {
  const { lang } = useLanguage();
  const copy = messages[lang];

  return (
    <div className={styles.page}>
      <MenuBar />
      <main className={styles.main}>
        <div className={styles.orbit} aria-hidden="true">
          <span>404</span>
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className={styles.description}>{copy.description}</p>
          <Link className={styles.action} href="/">
            {copy.action}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
