import { ShieldCheck, HardHat, Users, CalendarDays, FileText, Landmark } from 'lucide-react'
import { registrations } from '@/config/registrations'
import EditorialSection from '@/components/shared/EditorialSection'
import { proposedValues } from '@/config/editorial'
import InquiryBanner from '@/components/shared/InquiryBanner'
import Reveal from '@/components/shared/Reveal'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import SectionHeading from '@/components/shared/SectionHeading'
import { company, gallery } from '@/config/company'

export default function AboutPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader title={t("About Hewad Imtiaz")} description={t("Construction, road building and civil engineering across Afghanistan since 2019.")} />
      <Container>
        <Reveal className="grid items-center gap-10 pb-16 lg:grid-cols-2">
          <img src={gallery[0].src} srcSet={gallery[0].srcSet} sizes="(min-width: 1024px) 50vw, 100vw" decoding="async" alt={t(gallery[0].alt)} width={gallery[0].width} height={gallery[0].height} className="aspect-[4/3] w-full rounded-xl object-cover" />
          <div><SectionHeading eyebrow={t("Company overview")} title={t("Hewad Imtiaz Construction and Road Building Co")} description={t("Established on 1 January 2019, our company provides civil engineering, road construction and infrastructure development services across Afghanistan.")} /><div className="flex flex-wrap gap-3"><Link to="/services" className="brand-button">{t("Explore our services")}</Link><Link to="/company-profile" className="dark-button">{t("Company profile")}</Link></div></div>
        </Reveal>
        <div className="mb-10 grid grid-cols-2 gap-3 rounded-xl bg-stone-100 p-4 md:grid-cols-4"><div className="flex items-center gap-3 p-3"><CalendarDays className="text-amber-700"/><div><p className="text-xl font-bold">2019</p><p className="text-xs">{t("Established")}</p></div></div>{registrations.map((record,index)=>{const Icon=[ShieldCheck,FileText,Landmark][index];return <Link key={record.id} to={`/certifications/${record.id}`} className="flex items-center gap-3 border-s p-3"><Icon className="shrink-0 text-amber-700"/><div><p className="break-all font-bold" dir="ltr">{record.value}</p><p className="text-xs">{t(record.title)}</p></div></Link>})}</div><div className="grid gap-6 pb-12 md:grid-cols-2">
          <section className="editorial-card p-8"><h2 className="text-xl font-bold">{t("Leadership")}</h2><p className="mt-5 font-semibold">{t(company.leader)}</p><p className="text-slate-600">{t("CEO & President")}</p></section>
          <section className="editorial-card p-8"><h2 className="text-xl font-bold">{t("Company registrations")}</h2><dl className="mt-5 space-y-3">{[['License',company.license],['TIN',company.tin],['UNGM',company.ungm]].map(([label,value]) => <div key={label} className="flex justify-between gap-4"><dt className="text-slate-600">{t(label)}</dt><dd className="font-semibold">{value}</dd></div>)}</dl><Link to="/certifications" className="mt-5 inline-block font-semibold text-amber-800 hover:underline">{t("View registrations")}</Link></section>
        </div>
      </Container>
      <EditorialSection muted><SectionHeading eyebrow={t("Proposed company values")} title={t("A focus on responsible construction")} description={t("Illustrative principles for company review.")} /><div className="grid gap-5 md:grid-cols-3">{proposedValues.map(([title, description], index) => <article key={title} className="editorial-card p-8">{(() => { const Icon = [ShieldCheck,HardHat,Users][index]; return <Icon className="text-amber-700" size={32}/> })()}<h3 className="mt-5 text-xl font-bold">{t(title)}</h3><p className="mt-3 leading-7 text-slate-600">{t(description)}</p></article>)}</div></EditorialSection>
      <InquiryBanner />
    </>
  )
}
