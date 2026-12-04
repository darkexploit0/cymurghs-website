"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./cssfile/loader.module.css";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000); // 3000 ms = 3 saniye

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.preloader}>
      <div className={styles.loader}></div>
      <div className={styles.loaderLogo}>
        <Image
          src="/cymurghs.png"
          alt="Cymurghs Logo"
          width={572}
          height={593}
          className="h-auto w-[52px]"
          priority
        />
      </div>
    </div>
  );
}
