import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import fa from './fa.json'
import ps from './ps.json'

export const languages = [{ code: 'en', label: 'English' }, { code: 'fa', label: 'دری' }, { code: 'ps', label: 'پښتو' }] as const

function initialLanguage() {
  try {
    const saved = localStorage.getItem('hewadimtiaz-language')
    if (saved && languages.some(item => item.code === saved)) return saved
  } catch { /* Storage may be unavailable. */ }
  return 'en'
}

function applyLanguage(language: string) {
  document.documentElement.lang = language === 'fa' ? 'fa-AF' : language === 'ps' ? 'ps-AF' : 'en'
  document.title = i18n.t('Hewad Imtiaz Construction and Road Building Co')
  document.documentElement.dir = language === 'en' ? 'ltr' : 'rtl'
  try { localStorage.setItem('hewadimtiaz-language', language) } catch { /* Optional persistence. */ }
}

i18n.on('languageChanged', applyLanguage)
void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fa: { translation: fa }, ps: { translation: ps } },
  lng: initialLanguage(),
  fallbackLng: 'en',
  supportedLngs: ['en', 'fa', 'ps'],
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
})

export default i18n
