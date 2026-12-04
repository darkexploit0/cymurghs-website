"use client";

import { useEffect } from "react";
import MenuBar from "./MenuBar";
import { useLanguage } from "./components/LanguageContext";

const messages = {
  tr: {
    title: "Bir şeyler ters gitti.",
    description: "Sayfa yüklenirken beklenmeyen bir sorun oluştu.",
    retry: "Yeniden dene",
  },
  en: {
    title: "Something went wrong.",
    description: "An unexpected issue occurred while loading this page.",
    retry: "Try again",
  },
  zh: {
    title: "页面出现问题。",
    description: "加载此页面时发生意外错误。",
    retry: "重试",
  },
} as const;

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang } = useLanguage();
  const copy = messages[lang];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "7rem 1.5rem",
        background: "#030303",
        color: "#f7f7f5",
        textAlign: "center",
      }}
    >
      <MenuBar />
      <div>
        <p style={{ color: "#fd7a1c", letterSpacing: "0.2em", fontSize: "0.7rem" }}>
          CYMURGHS // ERROR
        </p>
        <h1 style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", fontWeight: 300 }}>
          {copy.title}
        </h1>
        <p style={{ color: "rgba(255,255,255,.62)" }}>{copy.description}</p>
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: "1.5rem",
            padding: "0.8rem 1.1rem",
            border: "1px solid rgba(253,122,28,.6)",
            color: "#fff",
            background: "transparent",
            cursor: "pointer",
          }}
        >
          {copy.retry}
        </button>
      </div>
    </main>
  );
}
