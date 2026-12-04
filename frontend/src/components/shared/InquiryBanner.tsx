import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Container from './Container'
import { gallery } from '@/config/company'

export default function InquiryBanner() {
  const { t } = useTranslation()
  return <section className="relative isolate overflow-hidden bg-amber-400 py-10 text-slate-950"><img src={gallery[0].src} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover"/><div className="absolute inset-0 -z-10 bg-gradient-to-r from-amber-400 via-amber-400/95 to-amber-300/90 rtl:bg-gradient-to-l"/><Container><div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="mb-3 text-xs font-bold uppercase text-slate-950 tracking-widest">{t('Contact our team')}</p><h2 className="text-2xl font-extrabold tracking-tight text-slate-950 md:text-4xl">{t('Have a construction project in mind?')}</h2><p className="mt-3 max-w-xl text-slate-950">{t('Contact our team to discuss your requirements.')}</p></div><Link to="/contact" className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-md bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">{t('Discuss your project')} <ArrowRight size={18} /></Link></div></Container></section>
}
