import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { company } from '@/config/company'

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact us" description="Get in touch with Hewad Imtiaz." />
      <Container>
        <div className="flex flex-col items-start gap-4 pb-16">
          <a className="underline" href={`mailto:${company.email}`}>{company.email}</a>
          <a className="underline" href={`tel:${company.phone}`}>{company.phone}</a>
          <a className="underline" href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
      </Container>
    </>
  )
}
