import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Container from './Container'
import { gallery } from '@/config/company'

export default function InquiryBanner() {
  const { t } = useTranslation()
  return <section className="relative isolate overflow-hidden bg-amber-700 py-10 text-white"><img src={gallery[0].src} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover"/><div className="absolute inset-0 -z-10 bg-gradient-to-r from-amber-800 via-amber-700/95 to-amber-700/65 rtl:bg-gradient-to-l"/><Container><div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="mb-3 text-xs font-bold uppercase text-white tracking-widest">{t('Contact our team')}</p><h2 className="text-2xl font-extrabold tracking-tight text-white md:text-4xl">{t('Have a construction project in mind?')}</h2><p className="mt-3 max-w-xl text-white">{t('Contact our team to discuss your requirements.')}</p></div><Link to="/contact" className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-md bg-white px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-50">{t('Discuss your project')} <ArrowRight size={18} /></Link></div></Container></section>
}
