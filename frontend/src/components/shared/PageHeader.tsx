import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Container from './Container'

export default function PageHeader({ title, description, parent }: { title: string; description: string; parent?: { title: string; to: string } }) {
  const { t } = useTranslation()
  return (
    <section className="mb-12 border-b border-slate-200 bg-slate-900 py-12 text-white sm:mb-16 sm:py-20">
      <Container>
        <nav aria-label={t("Breadcrumb")} className="mb-6 flex flex-wrap gap-2 text-sm text-slate-300">
          <Link to="/" className="hover:text-amber-300">{t("Home")}</Link><span aria-hidden="true">/</span>
          {parent && <><Link to={parent.to} className="hover:text-amber-300">{parent.title}</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page" className="text-amber-300">{title}</span>
        </nav>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-300">{description}</p>
      </Container>
    </section>
  )
}
