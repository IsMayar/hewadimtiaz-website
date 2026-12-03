import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { company } from '@/config/company'

export default function CertificationsPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader title={t("Company registrations")} description={t("Registration details published by Hewad Imtiaz.")} />
      <Container>
        <dl className="grid gap-5 pb-10 sm:grid-cols-3">{[{ label: 'License number', value: company.license }, { label: 'TIN number', value: company.tin }, { label: 'UNGM number', value: company.ungm }].map(item => <div key={item.label} className="rounded-xl border p-7"><FileText className="mb-4 text-amber-700" aria-hidden="true" /><dt className="text-sm text-slate-600">{t(item.label)}</dt><dd className="mt-2 break-words text-2xl font-bold">{item.value}</dd></div>)}</dl>
        <section className="mb-16 rounded-xl bg-slate-50 p-7"><h2 className="text-xl font-bold">{t("Company documentation")}</h2><p className="mt-3 leading-7 text-slate-600">{t("Contact our team to request copies of registration documents. The original website does not provide downloadable certificates.")}</p><Link to="/contact" className="brand-button mt-5">{t("Request documents")}</Link></section>
      </Container>
    </>
  )
}
