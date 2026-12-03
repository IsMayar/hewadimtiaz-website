import { useTranslation } from 'react-i18next'
import { processSteps } from '@/config/editorial'
import EditorialSection from './EditorialSection'

export default function Process() {
  const { t } = useTranslation()
  return <EditorialSection muted><div className="section-intro"><p className="eyebrow">{t('Project planning')}</p><h2>{t('From initial inquiry to handover')}</h2><p>{t('Illustrative project workflow; actual scope is agreed for each contract.')}</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{processSteps.map(([title, description], index) => <article key={title} className="editorial-card p-6"><span className="text-3xl font-bold text-amber-700">0{index + 1}</span><h3 className="mt-6 text-xl font-bold">{t(title)}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{t(description)}</p></article>)}</div></EditorialSection>
}
