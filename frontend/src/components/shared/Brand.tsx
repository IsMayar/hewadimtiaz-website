import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { company } from '@/config/company'

export default function Brand() {
  const { t } = useTranslation()
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label={t("Hewad Imtiaz home")}>
      <img src={company.logo} alt="" width={56} height={56} className="size-10 sm:size-12 shrink-0 object-contain" />
      <span>
        <span className="block text-sm sm:text-lg font-extrabold leading-tight tracking-tight">{t("HEWAD IMTIAZ")}</span>
        <span className="block text-[10px] sm:text-xs text-slate-600">{t("Construction & Road Building")}</span>
      </span>
    </Link>
  )
}
