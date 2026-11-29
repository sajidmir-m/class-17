import { Link } from 'react-router-dom'
import PublicLayout from '../../components/PublicLayout'
import { CtaBand, Icon, PageHero, SectionHeading } from '../../components/ui'

const services = [
  {
    title: 'Printer activations',
    description:
      'Dealer meets, product demos and business visits that put printers in front of decision makers, with trained promoters and day-wise reporting.',
    icon: 'printer',
    tag: 'Hardware',
  },
  {
    title: 'Projector & display demos',
    description:
      'School, campus and boardroom projections that show clarity, brightness and real use cases, not brochure claims.',
    icon: 'projector',
    tag: 'Education tech',
  },
  {
    title: 'School & campus programs',
    description:
      'Assemblies, interactive sessions and brand education programs run with permissions, safety and student engagement.',
    icon: 'school',
    tag: 'Schools',
  },
  {
    title: 'Dealer meets & channel programs',
    description:
      'Channel briefings, retailer engagement and industrial showcases that move stock and build preference.',
    icon: 'handshake',
    tag: 'Channel',
  },
  {
    title: 'Cricket & sports activations',
    description:
      'Match-day stalls, fan engagement and ground activations that connect brands with high-energy audiences.',
    icon: 'cricket',
    tag: 'Sports',
  },
  {
    title: 'Campaign planning & reporting',
    description:
      'City plans, manpower, materials, daily photo updates and closing reports so every rupee of activation is visible.',
    icon: 'chart',
    tag: 'Ops',
  },
]

const process = [
  { title: 'Brief', desc: 'Product, audience, cities and the outcome you need.' },
  { title: 'Plan', desc: 'Locations, approvals, teams, kits and timelines locked.' },
  { title: 'Execute', desc: 'On-ground teams deliver with supervisors checking quality daily.' },
  { title: 'Report', desc: 'Photos, footfall and a closing report with learnings.' },
]

export default function Services() {
  return (
    <PublicLayout>
      <PageHero
        eyebrow="Services"
        title={
          <>
            On-ground marketing that <em className="text-gradient font-medium italic">sells</em>.
          </>
        }
        subtitle="Class 17 runs printer, projector, school, dealer and cricket activations across India — planned like a campaign, executed like an operation."
        image="/agency/dealers.webp"
      >
        <Link to="/contact" className="btn-gold">
          Brief a campaign
        </Link>
      </PageHero>

      <section className="bg-white py-16 md:py-24">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-zinc-200 bg-zinc-200 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <article key={service.title} className="group bg-white p-8 transition duration-300 hover:bg-paper-50 md:p-10">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center border border-ink-950/15 text-signal transition group-hover:border-signal group-hover:bg-signal group-hover:text-white">
                    <Icon name={service.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm text-zinc-400">0{i + 1}</span>
                </div>
                <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-signal">{service.tag}</p>
                <h3 className="mt-3 text-2xl text-ink-950">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-600">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink-950 py-16 text-white md:py-24">
        <img src="/agency/school.webp" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/50" />
        <div className="container-x on-dark relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow mb-5">Why brands hire Class 17</p>
            <h2 className="font-display text-3xl font-semibold md:text-5xl">
              Not a media plan. An <em className="text-gradient font-medium italic">activation engine</em>.
            </h2>
          </div>
          <ul className="space-y-5 text-zinc-300">
            {[
              'Pan-India teams for metros and district markets',
              'Hardware demos people can see and touch',
              'School permissions and compliance handled',
              'Daily reporting with photos and outcomes',
            ].map((item) => (
              <li key={item} className="flex gap-3 border-b border-white/10 pb-5 text-base">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-signal" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-50 py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our process"
            title="How a Class 17 campaign runs"
            subtitle="A simple, accountable process from first call to final report."
          />
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
            {process.map((step, i) => (
              <li key={step.title} className="relative border-t-2 border-signal pt-6">
                <span className="font-display text-4xl text-ink-950/10">0{i + 1}</span>
                <h3 className="mt-3 text-xl text-ink-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </PublicLayout>
  )
}
