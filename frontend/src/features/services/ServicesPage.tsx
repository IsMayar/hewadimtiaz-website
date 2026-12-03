import { Link } from 'react-router-dom'
import { ArrowRight, Route, Building2, HardHat, Wrench, Landmark, Truck } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { serviceDetails } from './service-data'

const icons = [Route, Building2, HardHat, Wrench, Landmark, Truck]

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our services" description="Explore our six published construction and infrastructure service areas." />
      <Container>
        <div className="grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
          {serviceDetails.map((service, index) => {
            const Icon = icons[index]
            return <article key={service.slug} className="flex flex-col rounded-xl border border-slate-200 p-7">
              <Icon className="mb-5 text-amber-700" size={30} aria-hidden="true" />
              <h2 className="text-xl font-bold">{service.title}</h2>
              <p className="my-4 flex-1 leading-7 text-slate-600">{service.description}</p>
              <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 font-semibold text-amber-800 hover:underline">Learn more <ArrowRight size={16} /></Link>
            </article>
          })}
        </div>
      </Container>
    </>
  )
}
