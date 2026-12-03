import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Container from '@/components/shared/Container'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <Container>
      <section className="py-16">
        <h1 className="text-3xl font-semibold">{t("Page not found")}</h1>
        <Link className="mt-4 inline-block underline" to="/">{t("Return home")}</Link>
      </section>
    </Container>
  )
}
