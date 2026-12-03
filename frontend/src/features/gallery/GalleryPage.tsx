import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { gallery } from '@/config/company'

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Project gallery" description="Photographs published by Hewad Imtiaz." />
      <Container><div className="grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">{gallery.map(photo => <figure key={photo.src} className="overflow-hidden rounded-xl border"><img src={photo.src} alt={photo.alt} loading="lazy" width={800} height={580} className="aspect-[4/3] w-full object-cover" /><figcaption className="p-4 text-sm">{'caption' in photo ? photo.caption : photo.alt}</figcaption></figure>)}</div></Container>
    </>
  )
}
