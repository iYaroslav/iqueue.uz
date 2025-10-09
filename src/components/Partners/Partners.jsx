import { useTranslation } from 'next-i18next';
import styles from './Partners.module.scss';
import { useEffect, useRef } from "react";

const Partners = () => {
  const { t } = useTranslation('common');
  const trackRef = useRef(null)

  const logos = [
    "images/partners/2024-10-15 12.17.04.jpg",
    "images/partners/2024-10-15 12.17.30.jpg",
    "images/partners/2024-10-15 12.17.33.jpg",
    "images/partners/2024-10-15 12.17.37.jpg",
    "images/partners/2024-10-15 12.17.41.jpg",
    "images/partners/2024-10-15 12.17.45.jpg",
    "images/partners/2024-10-15 12.17.48.jpg",
    "images/partners/2024-10-15 12.17.55.jpg",
    "images/partners/2024-10-15 12.17.59.jpg",
    "images/partners/2024-10-15 12.18.03.jpg",
    "images/partners/2024-10-15 12.18.07.jpg",
    "images/partners/2024-10-15 12.18.10.jpg",
    "images/partners/Screenshot_2023_09_13_15_30_49_031_org_telegram_messenger_edit_removebg.png",
  ];

  return (
    <section className={styles.partners}>
      <div className="container">
        <h3 className={styles.partnersTitle}>
          {t('they_trust_us_title')}
        </h3>
        <p className={styles.partnersText}>
          {t('they_trust_us_subtitle')}
        </p>
        <div className={styles.partnersLogos}>
          <div ref={trackRef} className={`${styles.partnersTrack} logos-slide`}>
            {[...logos, ...logos].map((src, i) => (
              <img key={i} className={styles.partnersListImage} src={src} alt="" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Partners;
