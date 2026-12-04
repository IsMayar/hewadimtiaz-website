import InquiryBanner from '@/components/shared/InquiryBanner'
import Reveal from '@/components/shared/Reveal'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FileText, ShieldCheck, Landmark, ArrowRight } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { registrations } from '@/config/registrations'

export default function CertificationsPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader title={t("Company registrations")} description={t("Registration details published by Hewad Imtiaz.")} />
      <Container>
        <Reveal><dl className="grid gap-5 pb-10 sm:grid-cols-3">{registrations.map((item,index) => { const Icon=[ShieldCheck,FileText,Landmark][index]; return <div key={item.title} className="editorial-card flex flex-col items-center p-7 text-center"><span className="mb-5 rounded-xl bg-amber-100 p-4"><Icon className="text-amber-700" size={36} aria-hidden="true"/></span><dt className="text-sm text-slate-600">{t(item.title)}</dt><dd className="mt-2 break-words text-2xl font-bold">{item.value}</dd><p className="mt-4 flex-1 text-sm leading-7 text-slate-600">{t(item.description)}</p><Link to={`/certifications/${item.id}`} className="brand-button mt-5">{t("View details")}<ArrowRight size={16}/></Link></div>})}</dl></Reveal>
        <section className="mb-12 flex flex-wrap items-center gap-6 rounded-xl bg-slate-950 p-8 text-white sm:p-10"><FileText className="shrink-0 text-amber-300" size={64}/><div className="flex-1"><h2 className="text-xl font-bold">{t("Company documentation")}</h2><p className="mt-3 leading-7 text-slate-300">{t("Contact our team to request copies of registration documents. The original website does not provide downloadable certificates.")}</p><Link to="/contact?inquiry=documents" className="brand-button mt-5">{t("Request documents")}</Link></div></section>
      </Container>
      <InquiryBanner />
    </>
  )
}
