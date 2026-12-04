import InquiryBanner from '@/components/shared/InquiryBanner'
import Reveal from '@/components/shared/Reveal'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { registrations } from '@/config/registrations'

export default function CertificationsPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader title={t("Company registrations")} description={t("Registration details published by Hewad Imtiaz.")} />
      <Container>
        <Reveal><dl className="grid gap-5 pb-10 sm:grid-cols-3">{registrations.map(item => <div key={item.title} className="editorial-card p-8"><FileText className="mb-4 text-amber-700" aria-hidden="true" /><dt className="text-sm text-slate-600">{t(item.title)}</dt><dd className="mt-2 break-words text-2xl font-bold">{item.value}</dd><p className="mt-4 text-sm leading-7 text-slate-600">{t(item.description)}</p><Link to={`/certifications/${item.id}`} className="mt-5 inline-block font-semibold text-amber-800 hover:underline">{t("View details")}</Link></div>)}</dl></Reveal>
        <section className="mb-16 rounded-2xl bg-slate-950 p-8 text-white sm:p-12"><h2 className="text-xl font-bold">{t("Company documentation")}</h2><p className="mt-3 leading-7 text-slate-300">{t("Contact our team to request copies of registration documents. The original website does not provide downloadable certificates.")}</p><Link to="/contact" className="brand-button mt-5">{t("Request documents")}</Link></section>
      </Container>
      <InquiryBanner />
    </>
  )
}
