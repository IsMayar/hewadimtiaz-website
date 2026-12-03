import Reveal from '@/components/shared/Reveal'
import InquiryBanner from '@/components/shared/InquiryBanner'
import { useTranslation } from 'react-i18next'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { gallery } from '@/config/company'

export default function GalleryPage() {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const photo = gallery[index]
  const move = (delta: number) => setIndex(current => (current + delta + gallery.length) % gallery.length)
  return (
    <>
      <PageHeader title={t("Project gallery")} description={t("Explore photographs published by Hewad Imtiaz. Select a photograph to enlarge it.")} />
      <Container>
        <Reveal className="grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, i) => <button type="button" key={item.src} onClick={() => { setIndex(i); dialog.current?.showModal() }} className="editorial-card group relative overflow-hidden text-start hover:border-amber-600"><img src={item.src} srcSet={item.srcSet} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" decoding="async" alt={t(item.alt)} loading="lazy" width={item.width} height={item.height} className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.02]" /><span className="block p-6 text-base font-semibold">{t('caption' in item ? item.caption : item.alt)}</span></button>)}
        </Reveal>
      </Container>
      <dialog ref={dialog} aria-label={t("Gallery image preview")} onKeyDown={event => { if (event.key === 'ArrowLeft') move(document.documentElement.dir === 'rtl' ? 1 : -1); if (event.key === 'ArrowRight') move(document.documentElement.dir === 'rtl' ? -1 : 1) }} className="fixed inset-0 m-auto max-h-[95dvh] w-[95vw] max-w-5xl overflow-auto rounded-xl bg-slate-950 p-4 text-white backdrop:bg-black/80">
        <div className="flex items-center justify-between pb-3"><span aria-live="polite">{index + 1} / {gallery.length}</span><button type="button" aria-label={t("Close preview")} onClick={() => dialog.current?.close()} className="rounded p-3 hover:bg-white/15"><X /></button></div>
        <img src={photo.src} srcSet={photo.srcSet} sizes="95vw" decoding="async" alt={t(photo.alt)} loading="lazy" width={photo.width} height={photo.height} className="mx-auto max-h-[65dvh] w-full object-contain" />
        <div className="mt-4 flex items-center justify-between gap-3"><button type="button" aria-label={t("Previous photograph")} onClick={() => move(-1)} className="rounded p-3 hover:bg-white/15"><ChevronLeft /></button><p className="text-center text-sm">{t('caption' in photo ? photo.caption : photo.alt)}</p><button type="button" aria-label={t("Next photograph")} onClick={() => move(1)} className="rounded p-3 hover:bg-white/15"><ChevronRight /></button></div>
      </dialog>
      <InquiryBanner />
    </>
  )
}
