import { useTranslation } from 'react-i18next'
import { ArrowRight, Building2, HardHat, Landmark, Route, Truck, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '@/components/shared/Container'
import SectionHeading from '@/components/shared/SectionHeading'
import { company, gallery, services } from '@/config/company'

import { serviceDetails } from '@/features/services/service-data'

const icons = [Route, Building2, HardHat, Wrench, Landmark, Truck]
const credentials = [
  { label: 'Established', value: '2019' },
  { label: 'License number', value: company.license },
  { label: 'TIN number', value: company.tin },
  { label: 'UNGM number', value: company.ungm },
]

export default function HomePage() {
  const { t } = useTranslation()
  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-900 text-white">
        <img src={gallery[2].src} srcSet={gallery[2].srcSet} sizes="100vw" decoding="async" alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r rtl:bg-gradient-to-l from-slate-950 via-slate-950/85 to-slate-950/35" />
        <Container>
          <div className="max-w-3xl py-24 sm:py-32 lg:py-40">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">{t("Construction & infrastructure · Afghanistan")}</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{t("Building roads.")} <span className="text-amber-300">{t("Connecting communities.")}</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">{t(company.fullName)} {t('provides civil engineering, road construction and infrastructure services across Afghanistan.')}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="brand-button">{t("Discuss your project")} <ArrowRight size={18} /></Link>
              <Link to="/services" className="inline-flex items-center rounded-md border border-white/60 px-5 py-3 font-semibold hover:bg-white/10">{t("Explore services")}</Link>
            </div>
          </div>
        </Container>
      </section>
      <section aria-label={t("Company credentials")} className="border-b border-slate-200 bg-white">
        <Container>
          <dl className="grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
            {credentials.map(item => <div key={item.label} className="border-s-2 border-amber-400 ps-4"><dt className="text-xs font-medium text-slate-600">{t(item.label)}</dt><dd className="mt-1 break-words text-xl font-bold text-slate-900 sm:text-2xl">{item.value}</dd></div>)}
          </dl>
        </Container>
      </section>
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <img src={gallery[0].src} srcSet={gallery[0].srcSet} sizes="(min-width: 1024px) 50vw, 100vw" decoding="async" alt={t(gallery[0].alt)} loading="lazy" width={gallery[0].width} height={gallery[0].height} className="aspect-[4/3] w-full rounded-xl object-cover" />
            <div>
              <SectionHeading eyebrow={t("About us")} title={t("Engineering infrastructure across Afghanistan")} description={t("Established on 1 January 2019, Hewad Imtiaz works in construction, road building and civil engineering.")} />
              <div className="mb-6 border-s-4 border-amber-400 ps-4"><p className="font-semibold">{t(company.leader)}</p><p className="text-sm text-slate-600">{t("CEO & President")}</p></div>
              <Link to="/about" className="inline-flex items-center gap-2 font-semibold text-amber-800 hover:underline">{t("Learn about our company")} <ArrowRight size={17} /></Link>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-slate-50 py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow={t("What we do")} title={t("Our services")} description={t("Explore our construction, engineering and infrastructure capabilities.")} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = icons[index]
              return <div key={service} className="rounded-xl border border-slate-200 bg-white p-7"><div className="mb-5 inline-flex rounded-lg bg-amber-100 p-3 text-amber-900"><Icon aria-hidden="true" size={25} /></div><h3 className="text-lg font-semibold">{t(service)}</h3><Link to={`/services/${serviceDetails[index].slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-amber-800 hover:underline" aria-label={`${t("Explore services")}: ${t(service)}`}>{t("Learn more")} <ArrowRight size={15} /></Link></div>
            })}
          </div>
        </Container>
      </section>
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow={t("Our work")} title={t("Project gallery")} description={t("A selection of photographs from the company's existing project gallery.")} />
          <div className="grid gap-5 md:grid-cols-3">
            {[gallery[0], gallery[3], gallery[4]].map(photo => <figure key={photo.src} className="overflow-hidden rounded-xl border border-slate-200"><img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 768px) 33vw, 100vw" decoding="async" alt={t(photo.alt)} loading="lazy" width={photo.width} height={photo.height} className="aspect-[4/3] w-full object-cover" /><figcaption className="p-4 text-sm font-medium">{t('caption' in photo ? photo.caption : photo.alt)}</figcaption></figure>)}
          </div>
          <Link to="/gallery" className="mt-8 inline-flex items-center gap-2 font-semibold text-amber-800 hover:underline">{t("View all photographs")} <ArrowRight size={17} /></Link>
        </Container>
      </section>
      <section className="bg-amber-400 py-12 text-slate-950">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div><h2 className="text-3xl font-bold tracking-tight">{t("Have a construction project in mind?")}</h2><p className="mt-2">{t("Contact our team to discuss your requirements.")}</p></div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-6 py-3 font-semibold text-white hover:bg-slate-800">{t("Contact us")} <ArrowRight size={18} /></Link>
          </div>
        </Container>
      </section>
    </>
  )
}
