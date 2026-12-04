import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Printer, FileText } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { company } from '@/config/company'
import { registrations } from '@/config/registrations'
import { serviceDetails } from '@/features/services/service-data'

export default function CompanyProfilePage() {
 const {t}=useTranslation()
 return <><div className="no-print"><PageHeader title={t('Company profile')} description={t('Company overview')}/></div><Container><div className="no-print mb-6 flex flex-wrap gap-3"><button type="button" onClick={()=>window.print()} className="brand-button"><Printer size={18}/>{t('Print or save as PDF')}</button><Link to="/contact?inquiry=documents" className="dark-button"><FileText size={18}/>{t('Request documents')}</Link></div><article className="print-profile mb-12 rounded-xl border bg-white p-6 sm:p-10"><div className="flex items-center gap-4 border-b pb-5"><img src={company.logo} alt="" width={80} height={80}/><div><h1 className="text-2xl font-extrabold">{t(company.fullName)}</h1><p>{t('Company profile')} · 2019</p></div></div><p className="mt-6 text-sm text-slate-600">{t('Company profile based on published information; request official documents for verification.')}</p><p className="mt-4 leading-7">{t('Established on 1 January 2019, our company provides civil engineering, road construction and infrastructure development services across Afghanistan.')}</p><h2 className="mt-6 text-xl font-bold">{t('Leadership')}</h2><p>{t(company.leader)} · {t('CEO & President')}</p><h2 className="mt-6 text-xl font-bold">{t('Company registrations')}</h2><dl className="mt-3 grid gap-3 sm:grid-cols-3">{registrations.map(record=><div key={record.id} className="rounded-lg border p-3"><dt className="text-sm">{t(record.title)}</dt><dd className="font-bold" dir="ltr">{record.value}</dd></div>)}</dl><h2 className="mt-6 text-xl font-bold">{t('Our services')}</h2><div className="mt-3 grid gap-4 sm:grid-cols-2">{serviceDetails.map(service=><section key={service.slug}><h3 className="font-semibold">{t(service.title)}</h3><p className="text-sm leading-6 text-slate-600">{t(service.description)}</p></section>)}</div><h2 className="mt-6 text-xl font-bold">{t('Contact information')}</h2><p>{t(company.address)}</p><p><bdi>{company.phoneDisplay}</bdi> · <bdi>{company.email}</bdi></p></article></Container></>
}
