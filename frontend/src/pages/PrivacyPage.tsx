import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'

export default function PrivacyPage() {
  const { t } = useTranslation()
  return <><PageHeader title={t('Privacy policy')} description={t('Draft privacy information — pending company approval.')}/><Container><div className="mx-auto max-w-3xl space-y-5 pb-16">{[['Information submitted','The inquiry form collects your name, email, selected service and project message to prepare an email to the company.'],['Website preferences','The selected language is saved in your browser local storage.'],['External services','Google Maps and WhatsApp are external services with their own privacy practices.'],['Privacy questions','Contact the company to ask about handling, retention or deletion of your inquiry information.']].map(([title,description])=><section key={title} className="editorial-card p-7"><h2 className="text-xl font-bold">{t(title)}</h2><p className="mt-3 leading-7 text-slate-600">{t(description)}</p></section>)}<Link to="/contact" className="brand-button">{t('Contact us')}</Link></div></Container></>
}
