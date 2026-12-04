import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { company } from '@/config/company'

export default function Brand() {
  const { t } = useTranslation()
  return (
    <Link to="/" className="industrial-brand flex items-center gap-3" aria-label={t("Hewad Imtiaz home")}>
      <img src={company.logo} alt="" width={56} height={56} className="size-14 shrink-0 object-contain" />
      <span>
        <span className="block text-lg font-bold leading-tight tracking-tight">{t("HEWAD IMTIAZ")}</span>
        <span className="block text-xs text-white">{t("Construction & Road Building")}</span>
      </span>
    </Link>
  )
}
