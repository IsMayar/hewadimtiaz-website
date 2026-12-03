import type { PropsWithChildren } from 'react'
import Container from './Container'
import Reveal from './Reveal'

export default function EditorialSection({ children, muted = false }: PropsWithChildren<{ muted?: boolean }>) {
  return <section className={muted ? 'editorial-section bg-stone-100' : 'editorial-section'}><Container><Reveal>{children}</Reveal></Container></section>
}
