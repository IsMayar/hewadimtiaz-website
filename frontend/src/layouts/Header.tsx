import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { Mail, Menu, Phone, ChevronDown, ArrowRight, Route, Building2, HardHat, Wrench, Landmark, Truck } from 'lucide-react'
import Container from '@/components/shared/Container'
import Brand from '@/components/shared/Brand'
import LanguageSwitcher from '@/components/shared/LanguageSwitcher'
import { company } from '@/config/company'
import { navigation } from '@/config/navigation'
import { serviceDetails } from '@/features/services/service-data'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/sheet'

const serviceIcons = [Route, Building2, HardHat, Wrench, Landmark, Truck]

function ServicesMenu() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return <DropdownMenu><DropdownMenuTrigger className={'site-nav-link inline-flex items-center gap-1 px-2 py-3 text-sm font-semibold hover:text-amber-700 '+(pathname.startsWith('/services')?'text-amber-700':'text-slate-800')}>{t('Services')}<ChevronDown size={14}/></DropdownMenuTrigger><DropdownMenuContent align="center" sideOffset={12} className="w-[min(36rem,90vw)] rounded-xl border bg-white p-3 shadow-xl"><DropdownMenuItem onClick={()=>navigate('/services')} className="mb-2 cursor-pointer justify-between rounded-lg bg-amber-50 p-3 font-bold">{t('Explore all services')}<ArrowRight size={17}/></DropdownMenuItem><div className="grid gap-1 sm:grid-cols-2">{serviceDetails.map((service,i)=>{const Icon=serviceIcons[i];return <DropdownMenuItem key={service.slug} onClick={()=>navigate('/services/'+service.slug)} className="min-h-20 cursor-pointer items-start gap-3 rounded-lg p-3"><Icon className="mt-1 shrink-0 text-amber-700"/><span><span className="block font-semibold">{t(service.title)}</span><span className="mt-1 block text-xs leading-5 text-slate-600">{t(service.description)}</span></span></DropdownMenuItem>})}</div></DropdownMenuContent></DropdownMenu>
}

function MainNavigation() {
  const { t } = useTranslation()
  const [open,setOpen] = useState(false)
  const links = navigation.filter(item=>item.to!=='/contact')
  return <><nav aria-label={t('Main navigation')} className="hidden flex-1 items-center justify-end gap-1 xl:flex">{links.map(({label,to})=>to==='/services'?<ServicesMenu key={to}/>:<NavLink key={to} to={to} end={to==='/'} className={({isActive})=>'site-nav-link px-2 py-3 text-sm font-semibold hover:text-amber-700 '+(isActive?'text-amber-700':'text-slate-800')}>{t(label)}</NavLink>)}<div className="ms-2 flex shrink-0 items-center gap-2 border-s ps-3"><LanguageSwitcher/><Link to="/contact?inquiry=quote" className="brand-button whitespace-nowrap !min-h-10 !px-4 !py-2">{t('Request a quote')}</Link></div></nav>
  <div className="flex shrink-0 items-center gap-2 xl:hidden"><LanguageSwitcher/><Sheet open={open} onOpenChange={setOpen}><SheetTrigger aria-label={t('Open navigation')} className="rounded-lg bg-slate-950 p-2.5 text-white"><Menu/></SheetTrigger><SheetContent side={document.documentElement.dir==='rtl'?'left':'right'} className="w-[min(90vw,400px)] overflow-y-auto p-5"><SheetTitle className="text-lg font-bold">{t('Main navigation')}</SheetTitle><SheetDescription>{t(company.fullName)}</SheetDescription><nav aria-label={t('Mobile navigation')} className="space-y-1">{links.map(({label,to})=><div key={to}><NavLink onClick={()=>setOpen(false)} to={to} end={to==='/'} className={({isActive})=>'block rounded-lg px-3 py-3 font-semibold '+(isActive?'bg-amber-100':'hover:bg-stone-100')}>{t(label)}</NavLink>{to==='/services'&&<div className="mb-2 border-s ps-3">{serviceDetails.map(service=><Link onClick={()=>setOpen(false)} key={service.slug} to={'/services/'+service.slug} className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-amber-50">{t(service.title)}</Link>)}</div>}</div>)}</nav><Link onClick={()=>setOpen(false)} to="/contact?inquiry=quote" className="brand-button">{t('Request a quote')}</Link><a href={'tel:'+company.phone} className="flex items-center gap-2 text-sm"><Phone size={16}/><bdi>{company.phoneDisplay}</bdi></a></SheetContent></Sheet></div></>
}
export default function Header() {
  const { t } = useTranslation()
  const location=useLocation()
  return <><div className="hidden bg-slate-950 py-2 text-xs text-white sm:block"><Container><div className="flex flex-wrap items-center justify-between gap-3"><span>{t('Kabul, Afghanistan')}</span><div className="flex items-center gap-5"><a href={'tel:'+company.phone} className="flex items-center gap-2"><Phone size={13}/><bdi>{company.phoneDisplay}</bdi></a><a href={'mailto:'+company.email} className="flex items-center gap-2"><Mail size={13}/><bdi>{company.email}</bdi></a></div></div></Container></div><header className="site-header sticky top-0 z-30"><Container><div className="flex flex-wrap items-center justify-between gap-3 py-3"><Brand/><MainNavigation key={location.pathname}/></div></Container></header></>
}
