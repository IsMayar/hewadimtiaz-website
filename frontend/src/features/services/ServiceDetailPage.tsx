import Process from '@/components/shared/Process'
import { serviceScopes } from '@/config/editorial'
import InquiryBanner from '@/components/shared/InquiryBanner'
import Reveal from '@/components/shared/Reveal'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import NotFoundPage from '@/pages/NotFoundPage'
import { serviceDetails } from './service-data'

export default function ServiceDetailPage() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const service = serviceDetails.find(item => item.slug === slug)
  if (!service) return <NotFoundPage />
  return (
    <>
      <PageHeader title={t(service.title)} description={t(service.description)} parent={{ title: t('Services'), to: '/services' }} />
      <Container>
        <Reveal className="grid gap-8 pb-16 lg:grid-cols-[2fr_1fr]">
          <section className="editorial-card p-8">
            <h2 className="text-2xl font-bold">{t("Discuss your requirements")}</h2>
            <p className="mt-4 leading-7 text-slate-600">{t("Share the following information to help our team understand your project.")}</p>
            <ul className="mt-6 list-disc space-y-3 ps-5">{service.topics.map(topic => <li key={topic}>{t(topic)}</li>)}</ul>
            <h3 className="mt-8 border-t pt-6 text-xl font-bold">{t("Illustrative scope")}</h3><ul className="mt-4 grid gap-3 sm:grid-cols-2">{serviceScopes[serviceDetails.indexOf(service)].map(scope => <li key={scope} className="rounded-lg bg-stone-100 p-4 text-sm">{t(scope)}</li>)}</ul><Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="brand-button mt-8">{t("Contact our team")}</Link>
          </section>
          <aside className="rounded-xl bg-slate-50 p-6">
            <h2 className="mb-4 font-bold">{t("Other services")}</h2>
            <ul className="space-y-4">{serviceDetails.filter(item => item.slug !== slug).map(item => <li key={item.slug}><Link className="text-sm hover:underline" to={`/services/${item.slug}`}>{t(item.title)}</Link></li>)}</ul>
          </aside>
        </Reveal>
      </Container>
      <Process />
      <InquiryBanner />
    </>
  )
}
