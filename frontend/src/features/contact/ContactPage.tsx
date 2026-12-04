import { Mail, Phone, MapPin } from 'lucide-react'
import Reveal from '@/components/shared/Reveal'
import EditorialSection from '@/components/shared/EditorialSection'
import { faqs } from '@/config/editorial'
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
  const mode = params.get('inquiry') === 'quote' ? 'quote' : params.get('inquiry') === 'documents' ? 'documents' : 'general'
  const selected = services.find(service => service === params.get('service')) ?? ''
  return (
    <>
      <PageHeader title={t("Contact us")} description={t("Get in touch to discuss your construction and infrastructure requirements.")} />
      <Container>
        <Reveal className="grid gap-6 pb-10 lg:grid-cols-[1fr_1.5fr]">
          <aside className="space-y-5">
            <section className="editorial-card space-y-5 p-7">
              <Mail className="text-amber-700" aria-hidden="true" /><h2 className="text-xl font-bold">{t("Contact information")}</h2>
              <a className="flex items-center gap-3 break-all font-medium text-slate-700" href={`mailto:${company.email}`}>{company.email}</a>
              <a className="block break-all underline" href={`mailto:${company.alternativeEmail}`}>{company.alternativeEmail}</a>
              <a className="flex items-center gap-3 font-medium text-slate-700" href={`tel:${company.phone}`}><Phone size={16} aria-hidden="true" /><bdi>{company.phoneDisplay}</bdi></a>
              <a className="brand-button" href={company.whatsappUrl} target="_blank" rel="noopener noreferrer">{t("Chat on WhatsApp")}</a>
            </section>
            <section className="editorial-card p-7"><MapPin className="mb-4 text-amber-700" aria-hidden="true" /><h2 className="text-xl font-bold">{t("Our office")}</h2><address className="mt-4 not-italic leading-7">{t(company.address)}</address><p className="mt-4">{t(company.leader)} · {t('CEO & President')}</p><a className="mt-4 inline-block font-semibold text-amber-800 underline" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">{t("Open address in Google Maps")}</a></section>
          </aside>
          <ContactForm key={selected+mode} selected={selected} mode={mode} />
        </Reveal>
        <section className="pb-16"><h2 className="mb-4 text-2xl font-bold">{t("Office location")}</h2><iframe title={t("Google Maps search for the company office address")} src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-72 w-full rounded-xl border" /><p className="mt-3 text-sm text-slate-600">{t("Map based on the published street address; confirm the exact office location with our team.")}</p></section>
      </Container>
      <EditorialSection muted><div className="section-intro"><p className="eyebrow">{t("Contact our team")}</p><h2>{t("Frequently asked questions")}</h2></div><div className="grid gap-3">{faqs.map(([q, answer]) => <details key={q} className="editorial-card p-6"><summary className="cursor-pointer font-bold">{t(q)}</summary><p className="mt-4 leading-7 text-slate-600">{t(answer)}</p></details>)}</div></EditorialSection>
    </>
  )
}
