import { useTranslation } from 'react-i18next'
import { company } from '@/config/company'

export default function WhatsAppButton() {
  const { t } = useTranslation()
  return (
    <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={t("Chat with Hewad Imtiaz on WhatsApp")} className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] end-4 z-40 inline-flex min-h-12 max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full border border-green-200 bg-white py-2 ps-3 pe-5 text-sm font-bold text-green-800 shadow-lg transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700 sm:bottom-5 sm:end-5">
      <img src="/images/brands/whatsapp.svg" alt="" width={32} height={32} className="size-8 shrink-0 object-contain" />
      <span>{t("Chat on WhatsApp")}</span>
    </a>
  )
}
