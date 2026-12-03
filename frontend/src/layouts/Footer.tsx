import { Link } from 'react-router-dom'
import Container from '@/components/shared/Container'
import { company, services } from '@/config/company'
import { navigation } from '@/config/navigation'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 inline-flex rounded-lg bg-white p-2"><img src={company.logo} alt="Hewad Imtiaz logo" width={70} height={70} className="object-contain" /></div>
            <h2 className="font-bold text-white">{company.fullName}</h2>
            <p className="mt-3 text-sm leading-6">Construction and infrastructure services across Afghanistan since 2019.</p>
          </div>
          <div>
            <h2 className="mb-4 font-semibold text-white">Explore</h2>
            <ul className="space-y-3 text-sm">{navigation.map(item => <li key={item.to}><Link className="hover:text-amber-300" to={item.to}>{item.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="mb-4 font-semibold text-white">Our services</h2>
            <ul className="space-y-3 text-sm">{services.map(service => <li key={service}>{service}</li>)}</ul>
          </div>
          <div>
            <h2 className="mb-4 font-semibold text-white">Contact</h2>
            <address className="space-y-3 text-sm not-italic leading-6">
              <p>{company.address}</p>
              <a className="block hover:text-amber-300" href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
              <a className="block break-all hover:text-amber-300" href={`mailto:${company.email}`}>{company.email}</a>
              <a className="block hover:text-amber-300" href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </address>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-slate-800 py-6 text-xs">
          <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <Link to="/privacy-policy" className="hover:text-white">Privacy policy</Link>
        </div>
      </Container>
    </footer>
  )
}
