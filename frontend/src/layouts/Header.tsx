import LanguageSwitcher from '@/components/shared/LanguageSwitcher'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Mail, Menu, Phone, X } from 'lucide-react'
import Container from '@/components/shared/Container'
import Brand from '@/components/shared/Brand'
import { company } from '@/config/company'
import { navigation } from '@/config/navigation'

function NavigationLinks({ close }: { close?: () => void }) {
  const { t } = useTranslation()
  return navigation.filter(item => item.to !== '/contact').map(({ label, to }) => (
    <NavLink key={to} to={to} end={to === '/'} onClick={close} className={({ isActive }) => 'rounded-lg px-2 py-2 text-sm font-semibold transition-colors hover:text-amber-700 ' + (isActive ? 'bg-amber-50 text-amber-900' : 'text-slate-700')}>
      {t(label)}
    </NavLink>
  ))
}

function MainNavigation() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  return (
    <>
      <nav aria-label={t("Main navigation")} className="hidden flex-1 items-center justify-end gap-1 xl:flex">
        <NavigationLinks />
        <div className="ms-2 flex shrink-0 items-center gap-2 border-s border-slate-200 ps-3"><LanguageSwitcher /><Link to="/contact" className="brand-button whitespace-nowrap !min-h-10 !px-4 !py-2">{t("Contact us")}</Link></div>
      </nav>
      <div className="flex shrink-0 items-center gap-2 xl:hidden"><LanguageSwitcher /><button type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={t(open ? 'Close navigation' : 'Open navigation')} onClick={() => setOpen(!open)} className="rounded-md border border-slate-200 p-2.5">
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button></div>
      {open && (
        <nav id="mobile-navigation" aria-label={t("Mobile navigation")} className="flex w-full flex-col gap-2 border-t pt-4 xl:hidden">
          <NavigationLinks close={() => setOpen(false)} />
          <Link to="/contact" onClick={() => setOpen(false)} className="brand-button">{t("Contact us")}</Link>
        </nav>
      )}
    </>
  )
}

export default function Header() {
  const { t } = useTranslation()
  const location = useLocation()
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-lg">
      <div className="hidden bg-slate-900 py-2 text-xs text-white sm:block">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>{t("Kabul, Afghanistan")}</span>
            <div className="flex items-center gap-5">
              <a href={`tel:${company.phone}`} className="flex items-center gap-2"><Phone size={13} /> <bdi dir="ltr">{company.phoneDisplay}</bdi></a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-2"><Mail size={13} /> <bdi dir="ltr">{company.email}</bdi></a>
            </div>
          </div>
        </Container>
      </div>
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          <Brand />
          <MainNavigation key={location.pathname} />
        </div>
      </Container>
    </header>
  )
}
