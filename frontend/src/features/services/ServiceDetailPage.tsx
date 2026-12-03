import { Link, useParams } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import NotFoundPage from '@/pages/NotFoundPage'
import { serviceDetails } from './service-data'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = serviceDetails.find(item => item.slug === slug)
  if (!service) return <NotFoundPage />
  return (
    <>
      <PageHeader title={service.title} description={service.description} parent={{ title: 'Services', to: '/services' }} />
      <Container>
        <div className="grid gap-8 pb-16 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border p-7">
            <h2 className="text-2xl font-bold">Discuss your requirements</h2>
            <p className="mt-4 leading-7 text-slate-600">Share the following information to help our team understand your project.</p>
            <ul className="mt-6 list-disc space-y-3 pl-5">{service.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
            <Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="brand-button mt-8">Contact our team</Link>
          </section>
          <aside className="rounded-xl bg-slate-50 p-6">
            <h2 className="mb-4 font-bold">Other services</h2>
            <ul className="space-y-4">{serviceDetails.filter(item => item.slug !== slug).map(item => <li key={item.slug}><Link className="text-sm hover:underline" to={`/services/${item.slug}`}>{item.title}</Link></li>)}</ul>
          </aside>
        </div>
      </Container>
    </>
  )
}
