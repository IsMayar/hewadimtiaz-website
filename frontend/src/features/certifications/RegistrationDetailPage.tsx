import { FileText } from 'lucide-react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import DetailPanel from '@/components/shared/DetailPanel'
import NotFoundPage from '@/pages/NotFoundPage'
import { registrations } from '@/config/registrations'

export default function RegistrationDetailPage() {
  const { id } = useParams()
  const { t } = useTranslation()
  const record = registrations.find(item => item.id === id)
  if (!record) return <NotFoundPage />
  return <><PageHeader title={t(record.title)} description={t('Registration details published by Hewad Imtiaz.')} parent={{title:t('Certifications'),to:'/certifications'}}/><Container><div className="grid items-start gap-6 pb-16 lg:grid-cols-[2fr_1fr]"><div className="space-y-6"><section className="editorial-card p-8"><FileText size={42} className="mb-5 text-amber-700"/><p className="eyebrow">{t('Published identifier')}</p><h2 className="mt-3 text-4xl font-bold" dir="ltr">{record.value}</h2><p className="mt-5 leading-8 text-slate-600">{t(record.description)}</p></section><DetailPanel title="Documents to request" items={record.items}/></div><aside className="rounded-xl bg-slate-950 p-8 text-white"><h2 className="text-xl font-bold">{t('Company documentation')}</h2><p className="mt-4 leading-7 text-slate-300">{t('Contact our team to request copies of registration documents. The original website does not provide downloadable certificates.')}</p><Link to="/contact?inquiry=documents" className="brand-button mt-6">{t('Request documents')}</Link></aside></div></Container></>
}
