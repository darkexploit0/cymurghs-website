import Image from "next/image";
import styles from "../about.module.css";

export default function AboutIdentity() {
  return (
    <section className={`${styles.section} ${styles.sectionDark}`}>
      <div className={`${styles.container} ${styles.singleColumn}`}>
        <div className={`${styles.card} ${styles.cardAnimated} ${styles.parallaxSlow}`}>
          <h2>Peki ya biz kimiz?</h2>
          <p>
            Turkiye&apos;nin 16 farkli sehrinden gelen ogrenciler olarak yil boyunca internet tabanli sistemler
            uzerinden ulkemizdeki STEM erisilebilirligindeki esitsizligi gidermek adina calismalar yuruten
            Turkiye&apos;nin ilk ogrenci tabanli FRC takimiyiz.
          </p>
          <h3>Ne Yapiyoruz?</h3>
          <p>
            Geldigimiz farkli cografyalardaki uyelerimiz sayesinde bircok farkli sehirde robotik egitimleri, STEM -
            FIRST - teknoloji ve hayallere giden yolu somutlastirmak uzere konferanslar, cesitli FLL takimlarina
            mentorluklar, toplumumuzda eksik gordugumuz sosyal faaliyetleri arttirmak adina projeler organize
            ediyoruz.
          </p>
          <p>
            Ve tabii ki, robot yapiyoruz! Sirt cantalarimizda miller, yanimizdan ayirmadigimiz onluk anahtarlar ve
            alyan setlerimiz sadece sezon boyunca degil, tum yil boyunca bizimle.
          </p>
          <p>Dikkat: Yedigin portakali kumpasla olcmeyi unutma!</p>
          <div className={styles.mediaRow}>
            <div className={styles.mediaBox}>
              <Image src="/cymurghs.png" alt="Takım görseli 1" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className={styles.mediaBox}>
              <Image src="/cymurghs.png" alt="Takım görseli 2" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
