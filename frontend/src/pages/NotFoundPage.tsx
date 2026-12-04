import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Container from '@/components/shared/Container'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <Container>
      <section className="mx-auto my-12 max-w-xl rounded-xl bg-stone-100 p-12 text-center">
        <p className="mb-3 text-6xl font-extrabold text-amber-700">404</p><h1 className="text-3xl font-semibold">{t("Page not found")}</h1>
        <Link className="brand-button mt-6" to="/">{t("Return home")}</Link>
      </section>
    </Container>
  )
}
