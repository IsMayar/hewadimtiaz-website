import { CheckCircle2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function DetailPanel({ title, items }: { title: string; items: readonly string[] }) {
  const { t } = useTranslation()
  return <section className="editorial-card p-6 sm:p-8"><h2 className="text-xl font-bold">{t(title)}</h2><ul className="mt-5 space-y-4">{items.map(item => <li key={item} className="flex items-start gap-3 text-sm leading-7 text-slate-700"><CheckCircle2 size={19} className="mt-1 shrink-0 text-amber-700" aria-hidden="true" /><span>{t(item)}</span></li>)}</ul></section>
}
