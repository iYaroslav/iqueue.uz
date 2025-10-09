import { useTranslation } from 'next-i18next'
import { forwardRef } from 'react'
import styles from './Footer.module.scss'

const Footer = forwardRef(({
  mainRef,
  companyRef,
  productsRef,
  contactsRef,
  plusRef,
  currentBlock,
  setCurrentBlock,
}, ref) => {
  const { t } = useTranslation('common')

  const changeBlock = (block) => {
    if (block === 'main' && mainRef.current) {
      mainRef.current.scrollIntoView({ behavior: 'smooth' })
    } else if (block === 'company' && companyRef.current) {
      companyRef.current.scrollIntoView({ behavior: 'smooth' })
    } else if (block === 'products' && productsRef.current) {
      productsRef.current.scrollIntoView({ behavior: 'smooth' })
    } else if (block === 'contacts' && contactsRef.current) {
      contactsRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer ref={ref} className={styles.footer}>
      <div className="container">
        <div id="contacts" className={styles.footerTop}>
          <div className={styles.footerContact}>
            <a
              className={styles.footerContactPhone}
              href="tel:+998991152828"
            >
              +998 (99) 1152828
            </a>
            <a
              className={styles.footerContactAddress}
              href="https://www.google.com/maps/place/Buyuk+Ipak+Yo%27li+187,+Tashkent"
              target="_blank"
              rel="noopener noreferrer"
              title="Открыть на Google Maps"
            >
              {t('address')}
            </a>
          </div>
        </div>
        <div className={styles.footerCenter}>
          <div className={styles.footerLogo}>
            <img loading="lazy" src="images/logo.svg" alt="logo footer" />
          </div>
        </div>
        <nav className={styles.footerNav}>
          <ul className={styles.footerNavList}>
            <li className={styles.footerNavListItem}>
              <button onClick={() => changeBlock('main')} className={styles.footerNavListLink}>
                {t('main')}
              </button>
            </li>
            <li className={styles.footerNavListItem}>
              <button onClick={() => changeBlock('company')} className={styles.footerNavListLink}>
                {t('about_us')}
              </button>
            </li>
            <li className={styles.footerNavListItem}>
              <button onClick={() => changeBlock('products')} className={styles.footerNavListLink}>
                {t('products')}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
})

export default Footer
