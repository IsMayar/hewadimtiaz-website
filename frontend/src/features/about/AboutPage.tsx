import PageHeader from '@/components/shared/PageHeader'
import Container from '@/components/shared/Container'
import { company } from '@/config/company'

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Hewad Imtiaz" description="Construction, road building and civil engineering across Afghanistan since 2019." />
      <Container><div className="grid gap-6 pb-16 md:grid-cols-2"><section className="rounded-xl border p-6"><h2 className="text-xl font-bold">Company information</h2><p className="mt-3">{company.fullName}</p><p className="mt-2">Established: {company.established}</p></section><section className="rounded-xl border p-6"><h2 className="text-xl font-bold">Leadership</h2><p className="mt-3">{company.leader}</p><p className="text-slate-600">CEO & President</p></section></div></Container>
    </>
  )
}
