import { Link, NavLink } from 'react-router-dom'
import Container from '@/components/shared/Container'
import { company } from '@/config/company'
import { navigation } from '@/config/navigation'

export default function Header() {
  return (
    <header className="border-b">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 py-4">
          <Link to="/" className="font-semibold">{company.name}</Link>
          <nav aria-label="Main navigation" className="flex flex-wrap gap-4 text-sm">
            {navigation.map(({ label, to }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'font-semibold underline underline-offset-4' : 'text-muted-foreground hover:text-foreground'}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </Container>
    </header>
  )
}
