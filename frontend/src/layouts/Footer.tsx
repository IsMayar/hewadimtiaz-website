import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Container from '@/components/shared/Container'
import { company } from '@/config/company'
import { serviceDetails } from '@/features/services/service-data'
import { navigation } from '@/config/navigation'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="bg-slate-950 text-slate-300">
      <Container>
        <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 inline-flex bg-white p-2"><img src={company.logo} alt={t("Hewad Imtiaz logo")} width={70} height={70} className="object-contain" /></div>
            <h2 className="font-bold text-white">{t(company.fullName)}</h2>
            <p className="mt-3 text-sm leading-6">{t("Construction and infrastructure services across Afghanistan since 2019.")}</p><Link to="/company-profile" className="mt-4 inline-block text-sm font-bold text-amber-300">{t("Company profile")}</Link>
          </div>
          <div>
            <h2 className="mb-5 text-base font-bold text-white">{t("Explore")}</h2>
            <ul className="space-y-3 text-sm">{navigation.map(item => <li key={item.to}><Link className="hover:text-amber-300" to={item.to}>{t(item.label)}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="mb-4 font-semibold text-white">{t("Our services")}</h2>
            <ul className="space-y-3 text-sm">{serviceDetails.map(service => <li key={service.slug}><Link to={`/services/${service.slug}`} className="hover:text-amber-300">{t(service.title)}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="mb-4 font-semibold text-white">{t("Contact")}</h2>
            <address className="space-y-3 text-sm not-italic leading-6">
              <p>{t(company.address)}</p>
              <a className="block hover:text-amber-300" href={`tel:${company.phone}`}><bdi>{company.phoneDisplay}</bdi></a>
              <a className="block break-all hover:text-amber-300" href={`mailto:${company.email}`}><bdi>{company.email}</bdi></a>
              <a className="block hover:text-amber-300" href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">{t("WhatsApp")}</a>
            </address>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-slate-800 py-6 text-xs">
          <span>© {new Date().getFullYear()} {t(company.name)}. {t('All rights reserved.')}</span>
          <Link to="/privacy-policy" className="hover:text-white">{t("Privacy policy")}</Link>
        </div>
      </Container>
    </footer>
  )
}
