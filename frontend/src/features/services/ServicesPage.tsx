import Process from '@/components/shared/Process'
import { serviceScopes } from '@/config/editorial'
import InquiryBanner from '@/components/shared/InquiryBanner'
import Reveal from '@/components/shared/Reveal'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowRight, Route, Building2, HardHat, Wrench, Landmark, Truck } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { serviceDetails } from './service-data'

const icons = [Route, Building2, HardHat, Wrench, Landmark, Truck]

export default function ServicesPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader title={t("Our services")} description={t("Explore our six published construction and infrastructure service areas.")} />
      <Container>
        <Reveal className="grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
          {serviceDetails.map((service, index) => {
            const Icon = icons[index]
            return <article key={service.slug} className="editorial-card flex flex-col p-8">
              <div className="mb-6 flex items-center justify-between"><span className="rounded-xl bg-amber-100 p-4"><Icon className="text-amber-800" size={30} aria-hidden="true" /></span><span className="text-3xl font-bold text-slate-300">0{index + 1}</span></div>
              <h2 className="text-xl font-bold">{t(service.title)}</h2>
              <p className="my-4 flex-1 leading-7 text-slate-600">{t(service.description)}</p>
              <p className="mb-3 text-xs font-bold uppercase text-slate-600">{t("Illustrative scope")}</p><ul className="mb-6 space-y-2 border-t pt-4 text-sm text-slate-600">{serviceScopes[index].map(scope => <li key={scope}>• {t(scope)}</li>)}</ul><Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 font-semibold text-amber-800 hover:underline">{t("Learn more")} <ArrowRight size={16} /></Link>
            </article>
          })}
        </Reveal>
      </Container>
      <Process />
      <InquiryBanner />
    </>
  )
}
