import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { company } from '@/config/company'

export default function CertificationsPage() {
  return (
    <>
      <PageHeader title="Company registrations" description="Registration details published by Hewad Imtiaz." />
      <Container><dl className="grid gap-4 pb-16 sm:grid-cols-3">{[{ label: 'License number', value: company.license }, { label: 'TIN number', value: company.tin }, { label: 'UNGM number', value: company.ungm }].map(item => <div key={item.label} className="rounded-xl border p-6"><dt className="text-sm text-slate-600">{item.label}</dt><dd className="mt-2 text-xl font-bold">{item.value}</dd></div>)}</dl></Container>
    </>
  )
}
