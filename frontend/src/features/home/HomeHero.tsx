import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company, gallery } from '@/config/company'
import { serviceDetails } from '@/features/services/service-data'
import Container from '@/components/shared/Container'

const slides = [
  {photo:2, title:'Building roads.', highlight:'Connecting communities.', service:0},
  {photo:0, title:'Infrastructure Development', highlight:'Engineering infrastructure across Afghanistan', service:1},
  {photo:0, title:'Heavy Equipment Operations', highlight:'A focus on responsible construction', service:5},
] as const

export default function HomeHero(){
  const {t}=useTranslation()
  const [active,setActive]=useState(0)
  const slide=slides[active]
  const photo=gallery[slide.photo]
  const move=(n:number)=>setActive(i=>(i+n+slides.length)%slides.length)
  return <section className="home-hero relative isolate overflow-hidden bg-slate-950 text-white" aria-label={t('Our services')}><img key={photo.src} src={photo.src} srcSet={photo.srcSet} sizes="100vw" alt="" fetchPriority={active===0?'high':'auto'} className="absolute inset-0 -z-20 size-full object-cover"/><div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/20 rtl:bg-gradient-to-l"/><Container><div key={active} className="hero-enter max-w-3xl" aria-live="polite"><p className="mb-5 text-xs font-bold uppercase tracking-widest text-amber-300">{t('Construction & infrastructure · Afghanistan')}</p><h1 className="home-display">{t(slide.title)}<span className="block">{t(slide.highlight)}</span></h1><p className="mt-5 max-w-xl text-base leading-7 text-slate-200">{active===0?t(company.fullName)+' '+t('provides civil engineering, road construction and infrastructure services across Afghanistan.'):t(serviceDetails[slide.service].description)}</p><div className="mt-7 flex flex-wrap gap-3"><Link to={active===0?'/services':'/services/'+serviceDetails[slide.service].slug} className="brand-button">{t(active===0?'Our services':'Learn more')}<ArrowRight size={18}/></Link><Link to="/projects" className="inline-flex min-h-11 items-center gap-3 rounded-md border border-white/70 px-5 py-3 text-sm font-bold hover:bg-white/15">{t('Explore our projects')}<ArrowRight size={16}/></Link></div></div><div className="mt-8 flex items-center gap-3"><button type="button" aria-label={t('Previous slide')} onClick={()=>move(-1)} className="rounded-full border border-white/50 p-2 hover:bg-white/15"><ChevronLeft size={20}/></button>{slides.map((item,i)=><button key={item.service} type="button" aria-label={t(item.title)} aria-pressed={active===i} onClick={()=>setActive(i)} className="flex h-11 w-9 items-center justify-center"><span className={'h-1.5 w-full rounded-full '+(active===i?'bg-amber-400':'bg-white/50')}/></button>)}<button type="button" aria-label={t('Next slide')} onClick={()=>move(1)} className="rounded-full border border-white/50 p-2 hover:bg-white/15"><ChevronRight size={20}/></button></div></Container></section>
}
