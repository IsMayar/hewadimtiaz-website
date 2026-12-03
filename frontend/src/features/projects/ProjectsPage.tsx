import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { gallery } from '@/config/company'

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" description="Explore photographs of construction activities. Further project details will be published when available." />
      <Container><figure className="max-w-2xl overflow-hidden rounded-xl border"><img src={gallery[3].src} alt={gallery[3].alt} width={800} height={586} className="w-full" /><figcaption className="p-5 font-semibold">{gallery[3].caption}</figcaption></figure><Link className="my-8 inline-block font-semibold text-amber-800 hover:underline" to="/gallery">Explore the full gallery</Link></Container>
    </>
  )
}
