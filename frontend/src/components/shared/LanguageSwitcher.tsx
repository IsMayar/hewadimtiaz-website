import { useTranslation } from 'react-i18next'
import { languages } from '@/locales/i18n'

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  return <select aria-label={t('Language')} value={i18n.resolvedLanguage || 'en'} onChange={event => { void i18n.changeLanguage(event.target.value) }} className="max-w-28 rounded-md border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900">{languages.map(language => <option key={language.code} value={language.code} lang={language.code}>{language.label}</option>)}</select>
}
