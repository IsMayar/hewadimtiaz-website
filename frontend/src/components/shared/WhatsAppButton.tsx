import { useTranslation } from 'react-i18next'
import { MessageCircle } from 'lucide-react'
import { company } from '@/config/company'

export default function WhatsAppButton() {
  const { t } = useTranslation()
  return (
    <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={t("Chat with Hewad Imtiaz on WhatsApp")} className="fixed bottom-5 end-5 z-40 flex size-14 items-center justify-center rounded-full bg-green-700 text-white shadow-lg transition-colors hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
      <MessageCircle aria-hidden="true" size={26} />
    </a>
  )
}
