import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { services, company } from '@/config/company'
import { contactSchema, type ContactInput } from './contact-schema'
import { submitContact } from './contact-api'

const fieldClass = 'mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 focus:bg-white focus:ring-2 focus:ring-amber-400 text-sm aria-invalid:border-red-600'

export default function ContactForm({ selected, mode = 'general' }: { selected: ContactInput['service']; mode?: 'quote' | 'documents' | 'general' }) {
  const { t } = useTranslation()
  const [requestType,setRequestType]=useState(mode)
  const [status, setStatus] = useState<{ kind: 'success' | 'error'; message: string } | null>(null)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', service: selected, message: '', website: '' },
  })

  async function onSubmit(input: ContactInput) {
    setStatus(null)
    try {
      const prefix = requestType === 'quote' ? 'Quotation request: ' : requestType === 'documents' ? 'Document request: ' : ''
      await submitContact({...input, message: prefix + input.message})
      reset()
      setStatus({ kind: 'success', message: 'Your inquiry was accepted by our email service. Thank you for contacting us.' })
    } catch (error) {
      const message = error instanceof Error && ['Too many inquiries. Please try again later.', 'Please check your inquiry fields.'].includes(error.message)
        ? error.message : 'Unable to confirm submission. Please try again later or contact us directly.'
      setStatus({ kind: 'error', message })
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-bold">{t(requestType==='quote'?'Request a quote':requestType==='documents'?'Request documents':'Project inquiry')}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">{t("Tell us about your project. Your details will be used to respond to your inquiry.")}</p>
      <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit(onSubmit, () => setStatus(null))}>
        <div><label htmlFor="inquiry-type" className="text-sm font-medium">{t("Inquiry type")}</label><select id="inquiry-type" className={fieldClass} value={requestType} onChange={e=>setRequestType(e.target.value as typeof requestType)}><option value="general">{t("General inquiry")}</option><option value="quote">{t("Request a quote")}</option><option value="documents">{t("Request documents")}</option></select></div>{requestType==='quote'&&<p className="rounded-lg bg-amber-50 p-4 text-sm leading-6">{t("Include the project location, service required, estimated scope and any relevant specifications.")}</p>}<div className="grid gap-5 sm:grid-cols-2">
          <div><label htmlFor="contact-name" className="text-sm font-medium">{t("Full name")}</label><input id="contact-name" autoComplete="name" required maxLength={100} className={fieldClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')} />{errors.name && <p id="name-error" className="mt-1 text-sm text-red-700">{t(errors.name.message || 'Invalid value', { defaultValue: t('Invalid value') })}</p>}</div>
          <div><label htmlFor="contact-email" className="text-sm font-medium">{t("Email address")}</label><input id="contact-email" type="email" dir="ltr" autoComplete="email" required maxLength={200} className={fieldClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} />{errors.email && <p id="email-error" className="mt-1 text-sm text-red-700">{t(errors.email.message || 'Invalid value', { defaultValue: t('Invalid value') })}</p>}</div>
        </div>
        <div><label htmlFor="contact-service" className="text-sm font-medium">{t("Service")}</label><select id="contact-service" className={fieldClass} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined} {...register('service')}><option value="">{t("General inquiry")}</option>{services.map(service => <option key={service} value={service}>{t(service)}</option>)}</select>{errors.service && <p id="service-error" className="mt-1 text-sm text-red-700">{t(errors.service.message || 'Invalid value', { defaultValue: t('Invalid value') })}</p>}</div>
        <div><label htmlFor="contact-message" className="text-sm font-medium">{t("Project details")}</label><textarea id="contact-message" required maxLength={1470} rows={5} className={fieldClass} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')} />{errors.message && <p id="message-error" className="mt-1 text-sm text-red-700">{t(errors.message.message || 'Invalid value', { defaultValue: t('Invalid value') })}</p>}</div>
        <div hidden aria-hidden="true"><label>{t("Leave empty")}<input tabIndex={-1} autoComplete="off" {...register('website')} /></label></div>
        {status && <p role={status.kind === 'error' ? 'alert' : 'status'} className={'rounded-md border p-3 text-sm ' + (status.kind === 'error' ? 'border-red-200 text-red-800' : 'border-green-200 text-green-800')}>{t(status.message)}</p>}
        <button type="submit" disabled={isSubmitting} className="brand-button w-full disabled:cursor-not-allowed disabled:opacity-60">{t(isSubmitting ? 'Sending inquiry…' : 'Send inquiry')}<ArrowRight size={18}/></button>
        <p className="text-xs text-slate-600">{t("Alternatively, email")} <a className="underline" href={`mailto:${company.email}`}>{company.email}</a>.</p>
      </form>
    </section>
  )
}
