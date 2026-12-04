import Image from "next/image";
import styles from "../about.module.css";

export default function AboutValues() {
  return (
    <section className={`${styles.section} ${styles.sectionDark}`}>
      <div className={`${styles.container} ${styles.singleColumn}`}>
        <div className={`${styles.card} ${styles.cardAnimated} ${styles.parallaxFast}`}>
          <h2>Takim Degerlerimiz</h2>
          <p>Cymurghs olarak ulastigimiz insanlara ve takim uyelerimize neler ogretmeyi hedefliyoruz?</p>
          <div className={styles.valueList}>
            <article className={styles.valueItem}>
              <h3>✔ Engineering Skills</h3>
              <p>
                Mühendislik; var olanı keşfetmek değil, yeni bir şey üretmektir. Bu anlamda, matematik ve fizik
                değerlerini robot yapım süreci ile birleştirerek, üyelerimizin eğitim süreçlerini birebir haftalık
                görev kartları ile takip ediyoruz.
              </p>
            </article>
            <article className={styles.valueItem}>
              <h3>✔ Research</h3>
              <p>
                Spesifik bir konu üzerine araştırma yapabilme, günümüz iş dünyasında en çok aranan yeteneklerden
                biridir. Takımımızda, araştırma yapma süreci yönetimini ve rapor yazma becerilerini mentorlarımızın
                research yapmaya yönlendiren özenle hazırlanmış research taskları ile öğretiyoruz.
              </p>
            </article>
            <article className={styles.valueItem}>
              <h3>✔ Peer to Peer Experience Transmission</h3>
              <p>
                En iyi öğretmen, arkadaşlarımızdır. Kendini sürekli yenileyen ve dinamik bir yapıya sahip olan
                takımımızda, geçmiş üyelerimiz ve üniversite öğrencilerinden oluşan aktif mentorlarımız ile yaş
                aralığını küçük tutarak samimi ve kalıcı bir eğitim ortamı yaratıyoruz.
              </p>
            </article>
            <article className={styles.valueItem}>
              <h3>✔ Learning While Working</h3>
              <p>
                Lise çağındaki öğrenciler olarak genel olarak üniversiteye geçmeden iş deneyimi kazanma fırsatı
                yakalayamıyoruz. Cymurghs olarak üyelerimize erken yaşta birçok meslek dalını tanıtma ve o alanda
                çalışma fırsatı oluşturarak doğru meslek seçimi yapmalarını asiste etmiş oluyoruz.
              </p>
            </article>
            <article className={styles.valueItem}>
              <h3>✔ Career Mentoring</h3>
              <p>
                “İleride ne olacağım?”, “Hangi konuda yetenekliyim?” gibi soruların cevabını vermekte zorlanan birçok
                öğrenci bulunuyor. Pazarlama, yönetim, yazılım ve mühendislik gibi birçok alanda deneyimli
                mentorlarımız ile, hayallere giden yolun nasıl çizilip somutlaştırılacağı ve bu yolda nasıl
                ilerleneceği konusunda üyelerimizi cesaretlendiriyoruz.
              </p>
            </article>
            <article className={styles.valueItem}>
              <h3>✔ Cultural Exchange</h3>
              <p>
                Sabahları boyoz fotoğrafıyla uyanıp, öğle yemeğinde Adana kebabı görmek nasıl olur? Birçok farklı
                coğrafyadan kişileri bir araya getiren takımımız, bu kültürleri de tek platformda toplamamızı
                sağlıyor. Aynı ortamda ülkemizin çok farklı geleneklerini görerek, üyelerimizin genel kültürlerini
                altırmalarına uygun bir paylaşım alanı yaratmış oluyoruz.
              </p>
            </article>
            <article className={styles.valueItem}>
              <h3>✔ Teamwork &amp; Fun!</h3>
              <p>
                FIRST&apos;ün de dediği gibi, eğlenmeyi unutmayın! Birbirimizi yılda sadece yarışmalarda görebilen takım
                üyelerimiz, sadece online araçları kullanarak koordine olma ve birlikte çalışma konusunda oldukça
                deneyim sahibidir. Çalışırken birlikte gülüp stres olunca dans etmek burada anormal bir özellik değil!
              </p>
            </article>
          </div>
          <div className={styles.mediaRow}>
            <div className={styles.mediaBox}>
              <Image src="/cymurghs.png" alt="Değerler görseli 1" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className={styles.mediaBox}>
              <Image src="/cymurghs.png" alt="Değerler görseli 2" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
