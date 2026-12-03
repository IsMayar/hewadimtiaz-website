import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { company, services } from '@/config/company'

import ContactForm from './ContactForm'
const mapQuery = encodeURIComponent(company.address)

export default function ContactPage() {
  const { t } = useTranslation()
  const [params] = useSearchParams()
  const selected = services.find(service => service === params.get('service')) ?? ''
  return (
    <>
      <PageHeader title={t("Contact us")} description={t("Get in touch to discuss your construction and infrastructure requirements.")} />
      <Container>
        <div className="grid gap-8 pb-12 lg:grid-cols-[2fr_1fr]">
          <ContactForm key={selected} selected={selected} />
          <aside className="space-y-5">
            <section className="space-y-4 rounded-xl bg-slate-50 p-6">
              <h2 className="text-xl font-bold">{t("Contact information")}</h2>
              <a className="block break-all underline" href={`mailto:${company.email}`}>{company.email}</a>
              <a className="block break-all underline" href={`mailto:${company.alternativeEmail}`}>{company.alternativeEmail}</a>
              <a className="block underline" href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
              <a className="brand-button" href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">{t("Chat on WhatsApp")}</a>
            </section>
            <section className="rounded-xl border p-6"><h2 className="text-xl font-bold">{t("Our office")}</h2><address className="mt-4 not-italic leading-7">{t(company.address)}</address><p className="mt-4">{t(company.leader)} · {t('CEO & President')}</p><a className="mt-4 inline-block font-semibold text-amber-800 underline" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">{t("Open address in Google Maps")}</a></section>
          </aside>
        </div>
        <section className="pb-16"><h2 className="mb-4 text-2xl font-bold">{t("Office location")}</h2><iframe title={t("Google Maps search for the company office address")} src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-xl border" /><p className="mt-3 text-sm text-slate-600">{t("Map based on the published street address; confirm the exact office location with our team.")}</p></section>
      </Container>
    </>
  )
}
