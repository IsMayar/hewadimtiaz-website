import { useSearchParams } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { company, services } from '@/config/company'

const fieldClass = 'mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm'
const mapQuery = encodeURIComponent(company.address)

export default function ContactPage() {
  const [params] = useSearchParams()
  const selected = services.find(service => service === params.get('service')) ?? ''
  return (
    <>
      <PageHeader title="Contact us" description="Get in touch to discuss your construction and infrastructure requirements." />
      <Container>
        <div className="grid gap-8 pb-12 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Project inquiry</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Complete the fields to prepare an email in your email application. Online submission is not enabled yet.</p>
            <form className="mt-6 space-y-5" onSubmit={event => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              const subject = encodeURIComponent('Project inquiry: ' + String(data.get('service') || 'General inquiry'))
              const body = encodeURIComponent(['Name: ' + data.get('name'), 'Email: ' + data.get('email'), 'Service: ' + data.get('service'), '', String(data.get('message'))].join('\n'))
              window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
            }}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-medium">Full name<input name="name" autoComplete="name" required maxLength={100} className={fieldClass} /></label>
                <label className="text-sm font-medium">Email address<input name="email" type="email" autoComplete="email" required maxLength={200} className={fieldClass} /></label>
              </div>
              <label className="block text-sm font-medium">Service<select name="service" defaultValue={selected} className={fieldClass}><option value="">General inquiry</option>{services.map(service => <option key={service}>{service}</option>)}</select></label>
              <label className="block text-sm font-medium">Project details<textarea name="message" required maxLength={1500} rows={5} className={fieldClass} /></label>
              <button type="submit" className="brand-button">Open email application</button>
            </form>
          </section>
          <aside className="space-y-5">
            <section className="space-y-4 rounded-xl bg-slate-50 p-6">
              <h2 className="text-xl font-bold">Contact information</h2>
              <a className="block break-all underline" href={`mailto:${company.email}`}>{company.email}</a>
              <a className="block break-all underline" href={`mailto:${company.alternativeEmail}`}>{company.alternativeEmail}</a>
              <a className="block underline" href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
              <a className="brand-button" href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </section>
            <section className="rounded-xl border p-6"><h2 className="text-xl font-bold">Our office</h2><address className="mt-4 not-italic leading-7">{company.address}</address><p className="mt-4">{company.leader} · CEO & President</p><a className="mt-4 inline-block font-semibold text-amber-800 underline" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">Open address in Google Maps</a></section>
          </aside>
        </div>
        <section className="pb-16"><h2 className="mb-4 text-2xl font-bold">Office location</h2><iframe title="Google Maps search for the company office address" src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-xl border" /><p className="mt-3 text-sm text-slate-600">Map based on the published street address; confirm the exact office location with our team.</p></section>
      </Container>
    </>
  )
}
