import Image from "next/image";
import styles from "../about.module.css";

export default function AboutVisionMission() {
  return (
    <section id="team-section" className={`${styles.section} ${styles.sectionDark}`}>
      <div className={styles.container}>
        <div className={`${styles.card} ${styles.cardAnimated} ${styles.parallaxSlow}`}>
          <h2>Vizyon</h2>
          <p>
            Cymurghs&apos;un vizyonu, Turkiye&apos;nin her sehrinden uyeler kazanarak duzenli araliklarla projeler
            duzenleyen ve STEM egitim modelinin kullanilmadigi bolgelerdeki cocuklarin kolayca erisebilecekleri bir
            takim haline gelmektir.
          </p>
          <div className={styles.mediaBox}>
            <Image src="/cymurghs.png" alt="Vizyon görseli" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
        <div className={`${styles.card} ${styles.cardAnimated} ${styles.parallaxMedium}`}>
          <h2>Misyon</h2>
          <p>
            Cymurghs&apos;un misyonu, uyelerini bulundurdugu illerde cok cesitli komunitelere eriserek STEM ve FIRST
            degerlerini yaymak, uyelerine kendine ozel yeteneklerini kullanabilecekleri ve bu surecte robot yapim
            surecine asina olarak muhendislik degerleri kazanabilecekleri bir platform olusturmaktir.
          </p>
          <div className={styles.mediaBox}>
            <Image src="/cymurghs.png" alt="Misyon görseli" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
