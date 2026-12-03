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
        <div className="grid items-center gap-10 pb-16 lg:grid-cols-2">
          <img src={gallery[0].src} srcSet={gallery[0].srcSet} sizes="(min-width: 1024px) 50vw, 100vw" decoding="async" alt={t(gallery[0].alt)} width={gallery[0].width} height={gallery[0].height} className="aspect-[4/3] w-full rounded-xl object-cover" />
          <div><SectionHeading eyebrow={t("Company overview")} title={t("Hewad Imtiaz Construction and Road Building Co")} description={t("Established on 1 January 2019, our company provides civil engineering, road construction and infrastructure development services across Afghanistan.")} /><Link to="/services" className="brand-button">{t("Explore our services")}</Link></div>
        </div>
        <div className="grid gap-6 pb-16 md:grid-cols-2">
          <section className="rounded-xl border p-7"><h2 className="text-xl font-bold">{t("Leadership")}</h2><p className="mt-5 font-semibold">{t(company.leader)}</p><p className="text-slate-600">{t("CEO & President")}</p></section>
          <section className="rounded-xl border p-7"><h2 className="text-xl font-bold">{t("Company registrations")}</h2><dl className="mt-5 space-y-3">{[['License',company.license],['TIN',company.tin],['UNGM',company.ungm]].map(([label,value]) => <div key={label} className="flex justify-between gap-4"><dt className="text-slate-600">{t(label)}</dt><dd className="font-semibold">{value}</dd></div>)}</dl><Link to="/certifications" className="mt-5 inline-block font-semibold text-amber-800 hover:underline">{t("View registrations")}</Link></section>
        </div>
      </Container>
    </>
  )
}
