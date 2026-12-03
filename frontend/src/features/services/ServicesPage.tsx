import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { services } from '@/config/company'

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our services" description="Construction and infrastructure services across Afghanistan." />
      <Container><ul className="grid gap-4 pb-16 sm:grid-cols-2 lg:grid-cols-3">{services.map(service => <li key={service} className="rounded-xl border p-6 font-semibold">{service}</li>)}</ul></Container>
    </>
  )
}
