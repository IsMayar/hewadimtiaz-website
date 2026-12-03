import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { company } from '@/config/company'

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact us" description="Get in touch to discuss your construction and infrastructure requirements." />
      <Container>
        <div className="grid gap-5 pb-16 md:grid-cols-2">
          <section className="space-y-4 rounded-xl border p-6">
            <h2 className="text-xl font-bold">Contact information</h2>
            <a className="block underline" href={`mailto:${company.email}`}>{company.email}</a>
            <a className="block underline" href={`mailto:${company.alternativeEmail}`}>{company.alternativeEmail}</a>
            <a className="block underline" href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
            <a className="brand-button" href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </section>
          <section className="rounded-xl border p-6"><h2 className="text-xl font-bold">Our office</h2><address className="mt-4 not-italic leading-7">{company.address}</address><p className="mt-4">{company.leader} · CEO & President</p></section>
        </div>
      </Container>
    </>
  )
}
