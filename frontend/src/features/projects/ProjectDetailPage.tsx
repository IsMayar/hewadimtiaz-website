import Reveal from '@/components/shared/Reveal'
import InquiryBanner from '@/components/shared/InquiryBanner'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import NotFoundPage from '@/pages/NotFoundPage'
import { gallery } from '@/config/company'

export default function ProjectDetailPage() {
  const { t } = useTranslation()
  const { slug } = useParams()
  if (slug !== 'khoshk-road') return <NotFoundPage />
  return (
    <>
      <PageHeader title={t(gallery[3].caption)} description={t("Project photograph from the company's published gallery.")} parent={{ title: t('Projects'), to: '/projects' }} />
      <Container>
        <Reveal className="grid gap-8 pb-16 lg:grid-cols-[2fr_1fr]">
          <img src={gallery[3].src} srcSet={gallery[3].srcSet} sizes="(min-width: 1024px) 50vw, 100vw" decoding="async" alt={t(gallery[3].alt)} width={gallery[3].width} height={gallery[3].height} className="w-full rounded-xl" />
          <section className="editorial-card p-8"><h2 className="text-xl font-bold">{t("Project information")}</h2><p className="mt-4 leading-7 text-slate-600">{t("The project name appears on the published photograph. Further project documentation is not currently available online.")}</p><Link to="/contact" className="brand-button mt-6">{t("Request information")}</Link></section>
        </Reveal>
      </Container>
      <InquiryBanner />
    </>
  )
}
