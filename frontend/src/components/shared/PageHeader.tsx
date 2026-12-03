import Container from './Container'

export default function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{description}</p>
      </Container>
    </section>
  )
}
