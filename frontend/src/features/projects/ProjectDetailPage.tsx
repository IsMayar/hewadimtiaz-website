import InquiryBanner from '@/components/shared/InquiryBanner'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import DetailPanel from '@/components/shared/DetailPanel'
import Reveal from '@/components/shared/Reveal'
import NotFoundPage from '@/pages/NotFoundPage'
import { gallery } from '@/config/company'
import { sampleProjects, serviceScopes } from '@/config/editorial'
import { detailContent } from '@/config/detail-content'
import { serviceDetails } from '@/features/services/service-data'

export default function ProjectDetailPage() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const actual = slug === 'khoshk-road'
  const sample = sampleProjects.find(project => project.id === slug)
  if (!actual && !sample) return <NotFoundPage />
  const title = actual ? gallery[3].caption : sample!.title
  const category = actual ? 'Road Construction' : sample!.category
  const index = serviceDetails.findIndex(service => service.title === category)
  return <><PageHeader title={t(title)} description={t(actual ? "Project photograph from the company's published gallery." : sample!.description)} parent={{title:t('Projects'),to:'/projects'}} /><Container><Reveal className="grid items-start gap-8 pb-16 lg:grid-cols-[2fr_1fr]"><div className="space-y-6">{actual && <figure className="overflow-hidden rounded-2xl border"><img src={gallery[3].src} alt={t(gallery[3].alt)} width={gallery[3].width} height={gallery[3].height} className="w-full"/><figcaption className="p-4 text-sm text-slate-600">{t(gallery[3].caption)}</figcaption></figure>}<section className="editorial-card p-8"><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold">{t(actual ? 'Published photograph' : 'Illustrative example')}</span><h2 className="mt-5 text-2xl font-bold">{t('Project information')}</h2><p className="mt-4 leading-7 text-slate-600">{t(actual ? 'The project name appears on the published photograph. Further project documentation is not currently available online.' : 'Illustrative examples only. These are not completed or contracted company projects.')}</p></section><p className="text-sm text-slate-600">{t('Illustrative planning guidance; availability and final scope must be confirmed with the company.')}</p><DetailPanel title="Illustrative scope" items={serviceScopes[index]}/><DetailPanel title="Typical deliverables" items={detailContent[index].deliverables}/><DetailPanel title="Planning considerations" items={detailContent[index].considerations}/></div><aside className="space-y-5 lg:sticky lg:top-36"><section className="editorial-card p-7"><h2 className="text-xl font-bold">{t('Project information')}</h2><dl className="mt-5 space-y-4"><div><dt className="text-sm text-slate-500">{t('Service')}</dt><dd className="font-semibold">{t(category)}</dd></div><div><dt className="text-sm text-slate-500">{t('Project status')}</dt><dd className="font-semibold">{t(actual?'Not confirmed':'Illustrative example')}</dd></div></dl><Link to={`/contact?service=${encodeURIComponent(category)}`} className="brand-button mt-6 w-full">{t('Request information')}</Link></section><Link to="/projects" className="block text-sm font-bold text-amber-800 hover:underline">{t('Projects')}</Link></aside></Reveal></Container><InquiryBanner /></>
}
