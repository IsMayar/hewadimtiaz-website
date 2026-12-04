import { ScrollRestoration } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

export default function RootLayout() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only">{t("Skip to content")}</a>
      <Header />
      <main id="main-content" className="flex-1"><Outlet /></main>
      <Footer />
      <WhatsAppButton />
      <ScrollRestoration />
    </div>
  )
}
