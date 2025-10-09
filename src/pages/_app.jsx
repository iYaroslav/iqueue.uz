import "@/styles/globals.scss"
import { appWithTranslation } from 'next-i18next'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useTranslation } from 'next-i18next'

function MyApp({ Component, pageProps }) {
  const router = useRouter()
  const [defLang, setDefLang] = useState('')
  const { i18n } = useTranslation()

  useEffect(() => {
    const storageLocale = localStorage.getItem('defLocale')
    const existLocales = ['en', 'ru', 'uz']
    let hasLocale

    const browserLocale = navigator.language || navigator.languages[0]
    let locale = browserLocale.split('-')[0]

    hasLocale = existLocales.includes(locale)

    locale = hasLocale ? locale : 'uz'

    if (storageLocale) locale = storageLocale

    setDefLang(locale)

    router.push(
      {
        pathname: router.pathname,
        query: router.query,
      },
      router.asPath,
      { locale: locale },
    ).catch(console.error)
  }, [])

  if (process.env.NODE_ENV === 'development') {
    i18n.reloadResources()
      .then(() => console.log('i18n translations reloaded'))
      .catch((e) => console.error(e));
  }

  return <Component { ...pageProps } defLang={ defLang }/>
}

export default appWithTranslation(MyApp)
