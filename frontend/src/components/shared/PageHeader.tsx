import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Container from './Container'
import { gallery } from '@/config/company'

export default function PageHeader({ title, description, parent }: { title: string; description: string; parent?: { title: string; to: string } }) {
  const { t } = useTranslation()
  return <section className="industrial-page-header relative isolate mb-12 overflow-hidden bg-slate-950 py-16 text-white sm:mb-20 sm:py-24"><img src={gallery[2].src} alt="" className="absolute inset-0 -z-20 size-full object-cover opacity-65" fetchPriority="high" /><div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/50 to-black/20 rtl:bg-gradient-to-l" /><div className="industrial-grid absolute inset-0 -z-10" aria-hidden="true"/><Container><div className="hero-enter max-w-3xl"><nav aria-label={t('Breadcrumb')} className="mb-8 flex flex-wrap items-center gap-3 text-sm text-slate-300"><Link to="/" className="hover:text-amber-300">{t('Home')}</Link><span aria-hidden="true">/</span>{parent && <><Link to={parent.to} className="hover:text-amber-300">{parent.title}</Link><span aria-hidden="true">/</span></>}<span aria-current="page" className="text-amber-300">{title}</span></nav><span className="mb-5 block h-1 w-14 bg-amber-400" /><h1 className="industrial-page-title">{title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{description}</p></div></Container></section>
}
