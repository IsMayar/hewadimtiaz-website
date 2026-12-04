import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Container from './Container'

export default function InquiryBanner() {
  const { t } = useTranslation()
  return <section className="industrial-cta py-16"><Container><div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center"><div><p className="mb-3 text-xs font-bold uppercase text-white tracking-widest">{t('Contact our team')}</p><h2 className="text-3xl font-bold uppercase tracking-tight text-white md:text-5xl">{t('Have a construction project in mind?')}</h2><p className="mt-3 max-w-xl text-white">{t('Contact our team to discuss your requirements.')}</p></div><Link to="/contact" className="dark-button">{t('Discuss your project')} <ArrowRight size={18} /></Link></div></Container></section>
}
