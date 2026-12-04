import Image from "next/image";
import styles from "../about.module.css";

const awards = [
  {
    title: "Chairman's Ödülü",
    description:
      "Chairman's ödülü, FIRST'ün en prestijli ödülüdür. STEM değerlerini geniş komünitelere yayan ve ayrım yapmadan herkesin mühendislik ile tanışmasını sağlayan takımlara verilir. Ödül sahipleri projeleri ve davranışları ile diğer takımlara örnek oluşturur. Chairman's ödülünü alan takımlar, ülkelerini FIRST Dünya Şampiyonası'nda temsil etme hakkı kazanırlar.",
  },
  {
    title: "Mühendislikte Mükemmellik Ödülü",
    description:
      "Mühendislik sürecini profesyonel bir yaklaşımla oluşturan takımlara verilir. Robotun tasarım sürecindeki planlamalar, kullanılan yöntemler, mühendislik becerileri ölçülür. Uluslararasında değerlendirilen 2021 sezonu robotumuz Baby Simurg ile, Türkiye'den bu ödüle layık görülen tek takım olduk.",
  },
  {
    title: "Kontrol Sisteminde İnovasyon Ödülü",
    description:
      "Elektronik, mekanik ya da yazılımsal açıdan özgün ve yenilikçi bir kontrol sistemi veya parçalar tasarlayan takımlara verilir. Ayrıca ödülün verilmesinde, hazırlanan yazılımın oyunun rekabetine uygun olması, benzeri bulunmaması ve pratik olması da önemli faktörlerdir. Cymurghs, PID kontrol tekniklerini oyunun kurallarına uygun olarak robotuna başarıyla uygulayarak katıldığı ilk yarışma olan Turkish Off-Season 2018'de bu ödülü almaya hak kazanmıştır.",
  },
  {
    title: "Rookie All Star Ödülü",
    description:
      "Yarışmaya katılan rookieler arasındaki en çok etki alanına ulaşan ve yarışmanın her alanında örnek bir performans sergileyen takımlara verilir. Cymurghs ve Cymurghs'ün başlatıp sonrasında asiste ettiği FRC takımı Tuku 8246 ile joint team olarak katıldıkları Ankara Off-Season'da yaptıkları projeler ve geleceğe yönelik planlarındaki detaylar ile bu ödülü almaya hak kazanmıştır.",
  },
  {
    title: "Dean's List Ödülü",
    description:
      "Yarışmaya katılan tüm öğrenciler arasındaki FIRST değerlerini benimseyerek uygulayan ve takım için yaptığı fedakarlıkları ile öne çıkan öğrencilere verilir. İstanbul Regional 2019 yılında bu ödülü almaya hak kazanan öğrencimiz, Amerika'da gerçekleşen Houston Dünya Şampiyonası'nda FIRST'ün kurucusu Dean Kamen ile tanışmak üzere çağrılmıştır. 2021 INFINITE RECHARGE at Home sezonunda ise takım kaptanımız bu ödülü takıma bir kez daha kazandırarak başarıyı taçlandırdı ve Amerika'ya gitme hakkı kazandı.",
  },
  {
    title: "Jüri Özel Ödülü",
    description:
      "Yarışmada belirlenen ödül kriterlerinin dışında kendi alanlarında uzmanlaştıkları özellikleri ve dikkat çekici başarıları sayesinde jürilerin ilgisini çeken takıma verilir. Cymurghs, İstanbul Regional 2019, Ankara Off-Season 2019 ve İstanbul Regional 2020 yarışmalarında gösterdiği farklı coğrafyalardan öğrencileri bir araya getirip bunun koordinesini yönetebilmesi ve takım içi samimi tavırları ile jürilerin ilgisini çekerek bu ödülü almaya hak kazanmıştır.",
  },
];

export default function AboutAwards() {
  return (
    <section className={`${styles.section} ${styles.sectionDark}`}>
      <div className={`${styles.container} ${styles.singleColumn}`}>
        <div className={`${styles.card} ${styles.cardAnimated} ${styles.parallaxMedium}`}>
          <h2>3 Sezonda 9 Ödül</h2>
          <div className={styles.awardGrid}>
            {awards.map((award) => (
              <article key={award.title} className={styles.awardItem}>
                <h3>{award.title}</h3>
                <p>{award.description}</p>
              </article>
            ))}
          </div>
          <div className={styles.mediaRow}>
            <div className={styles.mediaBox}>
              <Image src="/cymurghs.png" alt="Cymurghs ödül görseli 1" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className={styles.mediaBox}>
              <Image src="/cymurghs.png" alt="Cymurghs ödül görseli 2" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
