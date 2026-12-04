import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import Container from './Container'
import { gallery } from '@/config/company'

export default function PageHeader({ title, description, parent, photoIndex }: { title: string; description: string; parent?: { title: string; to: string }; photoIndex?: number }) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const photo = gallery[photoIndex ?? (pathname.startsWith('/about') ? 1 : pathname.startsWith('/certifications') ? 4 : pathname.startsWith('/contact') ? 0 : pathname.startsWith('/projects') ? 3 : 2)] ?? gallery[2]
  return <section className="relative isolate mb-10 overflow-hidden bg-slate-950 py-12 text-white sm:mb-14 sm:py-16"><img src={photo.src} srcSet={photo.srcSet} sizes="100vw" alt="" className="absolute inset-0 -z-20 size-full object-cover" fetchPriority="high"/><div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/20 rtl:bg-gradient-to-l"/><Container><div className="hero-enter max-w-3xl"><nav aria-label={t('Breadcrumb')} className="mb-5 flex flex-wrap gap-2 text-xs text-slate-200"><Link to="/">{t('Home')}</Link><span aria-hidden="true">/</span>{parent && <><Link to={parent.to}>{parent.title}</Link><span aria-hidden="true">/</span></>}<span aria-current="page" className="text-amber-300">{title}</span></nav><h1 className="page-display">{title}</h1><p className="mt-3 max-w-xl text-base leading-7 text-slate-200">{description}</p></div></Container></section>
}
