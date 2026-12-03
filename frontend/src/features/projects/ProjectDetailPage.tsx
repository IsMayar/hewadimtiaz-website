import { Link, useParams } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import NotFoundPage from '@/pages/NotFoundPage'
import { gallery } from '@/config/company'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  if (slug !== 'khoshk-road') return <NotFoundPage />
  return (
    <>
      <PageHeader title={gallery[3].caption} description="Project photograph from the company's published gallery." parent={{ title: 'Projects', to: '/projects' }} />
      <Container>
        <div className="grid gap-8 pb-16 lg:grid-cols-[2fr_1fr]">
          <img src={gallery[3].src} alt={gallery[3].alt} width={800} height={586} className="w-full rounded-xl" />
          <section className="rounded-xl border p-6"><h2 className="text-xl font-bold">Project information</h2><p className="mt-4 leading-7 text-slate-600">The project name appears on the published photograph. Further project documentation is not currently available online.</p><Link to="/contact" className="brand-button mt-6">Request information</Link></section>
        </div>
      </Container>
    </>
  )
}
