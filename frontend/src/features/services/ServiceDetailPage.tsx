import { sampleProjects } from '@/config/editorial'
import { gallery } from '@/config/company'
import InquiryBanner from '@/components/shared/InquiryBanner'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import Reveal from '@/components/shared/Reveal'
import Process from '@/components/shared/Process'
import DetailPanel from '@/components/shared/DetailPanel'
import NotFoundPage from '@/pages/NotFoundPage'
import { serviceDetails } from './service-data'
import { serviceScopes } from '@/config/editorial'
import { detailContent } from '@/config/detail-content'

export default function ServiceDetailPage() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const index = serviceDetails.findIndex(item => item.slug === slug)
  if (index < 0) return <NotFoundPage />
  const service = serviceDetails[index]
  const detail = detailContent[index]
  const photo = gallery[[2,0,0,4,1,0][index]]
  return <><PageHeader title={t(service.title)} description={t(service.description)} parent={{ title: t('Services'), to: '/services' }} photoIndex={[2,0,0,4,1,0][index]} /><Container><Reveal className="grid items-start gap-8 pb-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"><div className="space-y-6"><section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"><p className="text-xs font-bold uppercase text-amber-700">{t('Service overview')}</p><h2 className="mt-4 text-3xl font-bold">{t(service.title)}</h2><p className="mt-4 leading-8 text-slate-700">{t(detail.overview)}</p><p className="mt-4 text-sm text-slate-600">{t('Illustrative planning guidance; availability and final scope must be confirmed with the company.')}</p></section><div className="grid gap-5 sm:grid-cols-2"><DetailPanel title="Illustrative scope" items={serviceScopes[index]} /><DetailPanel title="Typical deliverables" items={detail.deliverables} /></div><DetailPanel title="Planning considerations" items={detail.considerations} /><DetailPanel title="Discuss your requirements" items={service.topics} /></div><aside className="space-y-5 lg:sticky lg:top-36"><img src={photo.src} srcSet={photo.srcSet} sizes="(min-width:1024px) 33vw,100vw" alt={t(photo.alt)} width={photo.width} height={photo.height} className="aspect-[4/3] w-full rounded-xl object-cover"/><section className="rounded-2xl bg-amber-100 p-7"><h2 className="text-xl font-bold">{t('Discuss your project')}</h2><p className="mt-3 text-sm leading-7">{t('Share the following information to help our team understand your project.')}</p><Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="dark-button mt-5 w-full">{t('Contact our team')} <ArrowRight size={16}/></Link></section><nav aria-label={t('Other services')} className="editorial-card p-5"><h2 className="mb-3 font-bold">{t('Other services')}</h2>{serviceDetails.filter(item=>item.slug!==slug).map(item=><Link key={item.slug} to={`/services/${item.slug}`} className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 text-sm hover:bg-amber-50">{t(item.title)}<ArrowRight size={15}/></Link>)}</nav></aside></Reveal></Container><Container><section className="mb-12 rounded-xl border p-6"><h2 className="text-xl font-bold">{t("Projects")}</h2><div className="mt-4 flex flex-wrap gap-3">{index===0&&<Link to="/projects/khoshk-road" className="dark-button">{t(gallery[3].caption)}</Link>}{sampleProjects.filter(project=>project.category===service.title).map(project=><Link key={project.id} to={"/projects/"+project.id} className="rounded-lg border p-3 text-sm font-semibold text-amber-800">{t(project.title)} · {t("Illustrative example")}</Link>)}<Link to="/gallery" className="rounded-lg border p-3 text-sm font-semibold text-amber-800">{t("View photographs")}</Link></div></section></Container><Process /><InquiryBanner /></>
}
