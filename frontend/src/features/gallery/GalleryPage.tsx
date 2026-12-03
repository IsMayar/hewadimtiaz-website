import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { gallery } from '@/config/company'

export default function GalleryPage() {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const photo = gallery[index]
  const move = (delta: number) => setIndex(current => (current + delta + gallery.length) % gallery.length)
  return (
    <>
      <PageHeader title="Project gallery" description="Explore photographs published by Hewad Imtiaz. Select a photograph to enlarge it." />
      <Container>
        <div className="grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, i) => <button type="button" key={item.src} onClick={() => { setIndex(i); dialog.current?.showModal() }} className="group overflow-hidden rounded-xl border text-left hover:border-amber-600"><img src={item.src} alt={item.alt} loading="lazy" width={800} height={580} className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.02]" /><span className="block p-4 text-sm font-medium">{'caption' in item ? item.caption : item.alt}</span></button>)}
        </div>
      </Container>
      <dialog ref={dialog} aria-label="Gallery image preview" onKeyDown={event => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1) }} className="fixed inset-0 m-auto max-h-[95dvh] w-[95vw] max-w-5xl overflow-auto rounded-xl bg-slate-950 p-4 text-white backdrop:bg-black/80">
        <div className="flex items-center justify-between pb-3"><span aria-live="polite">{index + 1} / {gallery.length}</span><button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()} className="rounded p-3 hover:bg-white/15"><X /></button></div>
        <img src={photo.src} alt={photo.alt} className="mx-auto max-h-[65dvh] w-full object-contain" />
        <div className="mt-4 flex items-center justify-between gap-3"><button type="button" aria-label="Previous photograph" onClick={() => move(-1)} className="rounded p-3 hover:bg-white/15"><ChevronLeft /></button><p className="text-center text-sm">{'caption' in photo ? photo.caption : photo.alt}</p><button type="button" aria-label="Next photograph" onClick={() => move(1)} className="rounded p-3 hover:bg-white/15"><ChevronRight /></button></div>
      </dialog>
    </>
  )
}
