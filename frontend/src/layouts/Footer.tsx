import { Link } from 'react-router-dom'
import Container from '@/components/shared/Container'
import { company } from '@/config/company'

export default function Footer() {
  return (
    <footer className="border-t py-6 text-sm text-muted-foreground">
      <Container>
        <div className="flex flex-wrap justify-between gap-4">
          <span>{company.name} · {company.description}</span>
          <Link to="/privacy-policy">Privacy policy</Link>
        </div>
      </Container>
    </footer>
  )
}
