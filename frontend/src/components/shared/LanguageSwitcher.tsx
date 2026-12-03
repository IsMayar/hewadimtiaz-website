import { useTranslation } from 'react-i18next'
import { Globe, ChevronDown, Check } from 'lucide-react'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { languages } from '@/locales/i18n'

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const current = languages.find(language => language.code === i18n.resolvedLanguage) ?? languages[0]
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={t('Language') + ': ' + current.label} className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-amber-400 hover:bg-amber-50 focus-visible:ring-2 focus-visible:ring-amber-500">
        <Globe size={17} aria-hidden="true" />
        <span lang={current.code} dir={current.code === 'en' ? 'ltr' : 'rtl'}>{current.label}</span>
        <ChevronDown size={13} aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl" dir={current.code === 'en' ? 'ltr' : 'rtl'}>
        {languages.map(language => (
          <DropdownMenuItem key={language.code} onClick={() => { void i18n.changeLanguage(language.code) }} className={'flex min-h-11 cursor-pointer justify-between gap-4 rounded-lg px-3 ' + (current.code === language.code ? 'bg-amber-50 font-bold text-amber-900' : 'text-slate-700')}>
            <span lang={language.code} dir={language.code === 'en' ? 'ltr' : 'rtl'}>{language.label}</span>
            {current.code === language.code && <Check size={16} aria-hidden="true" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
