import EditorialSection from '@/components/shared/EditorialSection'
import { sampleProjects } from '@/config/editorial'
import { useState } from 'react'
import InquiryBanner from '@/components/shared/InquiryBanner'
import Reveal from '@/components/shared/Reveal'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { gallery } from '@/config/company'

export default function ProjectsPage() {
  const { t } = useTranslation()
  const [category, setCategory] = useState('')
  return (
    <>
      <PageHeader title={t("Projects")} description={t("Explore the published project photographs and available project information.")} />
      <Container>
        <Reveal className="grid gap-6 pb-16 md:grid-cols-2">
          <article className="editorial-card photo-card overflow-hidden"><img src={gallery[3].src} srcSet={gallery[3].srcSet} sizes="(min-width: 1024px) 50vw, 100vw" decoding="async" alt={t(gallery[3].alt)} width={gallery[3].width} height={gallery[3].height} className="aspect-video w-full object-cover" /><div className="p-6"><h2 className="text-xl font-bold">{t(gallery[3].caption)}</h2><Link to="/projects/khoshk-road" className="mt-4 inline-block font-semibold text-amber-800 hover:underline">{t("View project")}</Link></div></article>
          <article className="editorial-card photo-card overflow-hidden"><img src={gallery[0].src} srcSet={gallery[0].srcSet} sizes="(min-width: 1024px) 50vw, 100vw" decoding="async" alt={t(gallery[0].alt)} loading="lazy" width={gallery[0].width} height={gallery[0].height} className="aspect-video w-full object-cover" /><div className="p-6"><h2 className="text-xl font-bold">{t("Construction photo gallery")}</h2><Link to="/gallery" className="mt-4 inline-block font-semibold text-amber-800 hover:underline">{t("View photographs")}</Link></div></article>
        </Reveal>
      </Container>
      <EditorialSection muted><div className="section-intro"><p className="eyebrow">{t("Sample project scenarios")}</p><h2>{t("Explore potential project types")}</h2><p>{t("Illustrative examples only. These are not completed or contracted company projects.")}</p></div><div className="mb-6 flex flex-wrap gap-2">{["", ...new Set(sampleProjects.map(project => project.category))].map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? "rounded-full bg-slate-950 px-4 py-2 text-sm text-white" : "rounded-full border bg-white px-4 py-2 text-sm"}>{t(item || "All examples")}</button>)}</div><div className="grid gap-5 md:grid-cols-3">{sampleProjects.filter(project => !category || project.category === category).map(project => <article key={project.id} className="editorial-card overflow-hidden"><div className="flex aspect-video items-center justify-center bg-slate-900 text-amber-300"><span className="text-sm font-bold">{t("Illustrative example")}</span></div><div className="p-6"><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">{t("Illustrative example")}</span><h3 className="mt-5 text-xl font-bold">{t(project.title)}</h3><p className="mt-2 text-sm text-amber-800">{t(project.category)}</p><p className="mt-4 leading-7 text-slate-600">{t(project.description)}</p><Link to={`/projects/${project.id}`} className="mt-6 inline-block font-bold text-amber-800 hover:underline">{t("View project")}</Link></div></article>)}</div></EditorialSection>
      <InquiryBanner />
    </>
  )
}
