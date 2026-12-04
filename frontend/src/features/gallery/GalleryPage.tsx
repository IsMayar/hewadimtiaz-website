import Reveal from '@/components/shared/Reveal'
import InquiryBanner from '@/components/shared/InquiryBanner'
import { useTranslation } from 'react-i18next'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { gallery } from '@/config/company'

export default function GalleryPage() {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const [filter, setFilter] = useState('')
  const categories = ['Heavy Equipment Operations', 'Civil Engineering Projects', 'Road Construction', 'Road Construction', 'Civil Engineering Projects']
  const visible = gallery.map((item,i)=>({item,i})).filter(({i})=>!filter || categories[i]===filter)
  const dialog = useRef<HTMLDialogElement>(null)
  const photo = gallery[index]
  const move = (delta: number) => setIndex(current => { const position=visible.findIndex(item=>item.i===current); return visible[(position+delta+visible.length)%visible.length]?.i ?? current })
  return (
    <>
      <PageHeader title={t("Project gallery")} description={t("Explore photographs published by Hewad Imtiaz. Select a photograph to enlarge it.")} />
      <Container>
        <div className="mb-6 flex flex-wrap gap-2">{["", ...new Set(categories)].map(category=><button key={category} type="button" aria-pressed={filter===category} onClick={()=>setFilter(category)} className={filter===category?"rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950":"rounded-full border bg-stone-50 px-4 py-2 text-sm font-semibold"}>{t(category || "All photographs")}</button>)}</div>
        <Reveal className="grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(({item,i}) => <button type="button" key={item.src} onClick={() => { setIndex(i); dialog.current?.showModal() }} className="editorial-card photo-card group relative overflow-hidden text-start hover:border-amber-600"><img src={item.src} srcSet={item.srcSet} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" decoding="async" alt={t(item.alt)} loading="lazy" width={item.width} height={item.height} className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.02]" /><span className="absolute end-3 top-3 rounded-lg bg-slate-950/75 p-2 text-white"><ZoomIn size={19}/></span><span className="block p-4 text-sm font-semibold">{t('caption' in item ? item.caption : item.alt)}</span></button>)}
        </Reveal>
      </Container>
      <dialog ref={dialog} aria-label={t("Gallery image preview")} onKeyDown={event => { if (event.key === 'ArrowLeft') move(document.documentElement.dir === 'rtl' ? 1 : -1); if (event.key === 'ArrowRight') move(document.documentElement.dir === 'rtl' ? -1 : 1) }} className="fixed inset-0 m-auto max-h-[95dvh] w-[95vw] max-w-5xl overflow-auto rounded-xl bg-slate-950 p-4 text-white backdrop:bg-black/80">
        <div className="flex items-center justify-between pb-3"><span aria-live="polite">{visible.findIndex(item=>item.i===index)+1} / {visible.length}</span><button type="button" aria-label={t("Close preview")} onClick={() => dialog.current?.close()} className="rounded p-3 hover:bg-white/15"><X /></button></div>
        <img src={photo.src} srcSet={photo.srcSet} sizes="95vw" decoding="async" alt={t(photo.alt)} loading="lazy" width={photo.width} height={photo.height} className="mx-auto max-h-[65dvh] w-full object-contain" />
        <div className="mt-4 flex items-center justify-between gap-3"><button type="button" aria-label={t("Previous photograph")} onClick={() => move(-1)} className="rounded p-3 hover:bg-white/15"><ChevronLeft /></button><p className="text-center text-sm">{t('caption' in photo ? photo.caption : photo.alt)}</p><button type="button" aria-label={t("Next photograph")} onClick={() => move(1)} className="rounded p-3 hover:bg-white/15"><ChevronRight /></button></div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">{visible.map(({item,i})=><button key={item.src} type="button" aria-label={t(item.alt)} aria-pressed={index===i} onClick={()=>setIndex(i)} className={"overflow-hidden rounded-lg border-2 "+(index===i?"border-amber-400":"border-transparent opacity-65 hover:opacity-100")}><img src={item.src} alt="" width={80} height={58} className="h-14 w-20 object-cover"/></button>)}</div></dialog>
      <InquiryBanner />
    </>
  )
}
