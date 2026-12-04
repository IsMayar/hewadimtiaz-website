import { gallery } from '@/config/company'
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

const photoIndices = [2,0,null,4,1,0] as const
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
            const photoIndex = photoIndices[index]
            const photo = photoIndex === null ? null : gallery[photoIndex]
            return <article key={service.slug} className="editorial-card photo-card group flex flex-col overflow-hidden">
              <Link to={`/services/${service.slug}`} className="relative block overflow-hidden bg-slate-950" aria-label={t(service.title)}>{photo ? <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width:1024px) 33vw, 100vw" alt="" loading="lazy" className="aspect-video w-full object-cover"/> : <div className="flex aspect-video items-center justify-center bg-slate-900"><Icon size={72} className="text-amber-300"/></div>}<span className="absolute bottom-3 start-3 rounded-lg bg-amber-400 p-3 text-slate-950"><Icon size={24}/></span></Link><div className="flex flex-1 flex-col p-6">
              <h2 className="text-xl font-bold">{t(service.title)}</h2>
              <p className="my-4 flex-1 leading-7 text-slate-600">{t(service.description)}</p>
              <p className="mb-3 text-xs font-bold uppercase text-slate-600">{t("Illustrative scope")}</p><ul className="mb-6 space-y-2 border-t pt-4 text-sm text-slate-600">{serviceScopes[index].map(scope => <li key={scope}>• {t(scope)}</li>)}</ul><Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 font-semibold text-amber-800 hover:underline">{t("Learn more")} <ArrowRight size={16} /></Link>
            </div></article>
          })}
        </Reveal>
      </Container>
      <Process />
      <InquiryBanner />
    </>
  )
}
