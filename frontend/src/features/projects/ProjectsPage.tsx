import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { gallery } from '@/config/company'

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" description="Explore the published project photographs and available project information." />
      <Container>
        <div className="grid gap-6 pb-16 md:grid-cols-2">
          <article className="overflow-hidden rounded-xl border"><img src={gallery[3].src} alt={gallery[3].alt} width={800} height={586} className="aspect-video w-full object-cover" /><div className="p-6"><h2 className="text-xl font-bold">{gallery[3].caption}</h2><Link to="/projects/khoshk-road" className="mt-4 inline-block font-semibold text-amber-800 hover:underline">View project</Link></div></article>
          <article className="overflow-hidden rounded-xl border"><img src={gallery[0].src} alt={gallery[0].alt} loading="lazy" width={800} height={580} className="aspect-video w-full object-cover" /><div className="p-6"><h2 className="text-xl font-bold">Construction photo gallery</h2><Link to="/gallery" className="mt-4 inline-block font-semibold text-amber-800 hover:underline">View photographs</Link></div></article>
        </div>
      </Container>
    </>
  )
}
