import { useTranslation } from 'react-i18next'
import { ClipboardList, DraftingCompass, HardHat, CheckCircle2 } from 'lucide-react'
import { processSteps } from '@/config/editorial'
import Container from './Container'
import Reveal from './Reveal'

const icons = [ClipboardList, DraftingCompass, HardHat, CheckCircle2]
export default function Process() {
  const { t } = useTranslation()
  return <section className="bg-slate-950 py-12 text-white"><Container><Reveal className="grid items-start gap-8 lg:grid-cols-[1fr_3fr]"><div><p className="text-xs font-bold uppercase text-amber-300">{t('Project planning')}</p><h2 className="mt-3 text-3xl font-extrabold">{t('From initial inquiry to handover')}</h2><p className="mt-3 text-xs leading-6 text-slate-300">{t('Illustrative project workflow; actual scope is agreed for each contract.')}</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{processSteps.map(([title,description],i)=>{const Icon=icons[i];return <article key={title} className="rounded-lg border border-white/15 bg-white/5 p-4"><div className="flex items-center gap-3"><span className="rounded bg-amber-400 px-2 py-1 text-sm font-bold text-slate-950">0{i+1}</span><Icon size={24} className="text-amber-300"/></div><h3 className="mt-4 font-bold">{t(title)}</h3><p className="mt-2 text-xs leading-6 text-slate-300">{t(description)}</p></article>})}</div></Reveal></Container></section>
}
