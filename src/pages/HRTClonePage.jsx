// Hormone Health page: perimenopause, menopause and sexual health. The live
// TopLine MD site treats hormone replacement as a single line under GYN
// Services; this gives it a page of its own.

import FAQSection from '../components/FAQSection'
import { PracticePage, PageHero, HeroActions, Split, RuledList, Closing, Rise } from '../components/practice/kit'
import { WRAP, H2 } from '../components/practice/tokens'
import { HRT_FAQS } from '../content/faqs'

// Verbatim from the practice's GYN Services page: the symptoms hormonal
// change can bring on through perimenopause and menopause.
const SYMPTOMS = [
  'Hot flashes',
  'Night sweats',
  'Insomnia',
  'Vaginal dryness',
  'Mood swings',
  'Decreased libido',
]

const STAGES = [
  {
    label: 'Perimenopause',
    text: 'The years before your last period. Cycles become unpredictable, and sleep, mood and energy often change first. Many women are told they are too young for this conversation. They are not, and an early evaluation gives you more options.',
    shop: '/category/perimenopause',
  },
  {
    label: 'Menopause',
    text: 'After your periods stop, symptoms can continue for years and affect sleep, bone health and daily comfort. Treatment is not automatic and it is not for everyone. It is a decision to make with your own physician.',
    shop: '/category/menopause',
  },
  {
    label: 'Sexual health',
    text: 'Dryness, discomfort and changes in desire are among the most common effects of hormonal change, and among the least discussed. We treat them as ordinary clinical concerns.',
    shop: '/category/sexual-health',
  },
]

const APPROACH = [
  {
    title: 'An evaluation first',
    text: 'We go through your symptoms, your history and where you are in the transition before prescribing anything.',
  },
  {
    title: 'Therapy chosen for you',
    text: 'When hormone therapy is indicated, it is matched to your symptoms and your health history.',
  },
  {
    title: 'Regular review',
    text: 'Hormone needs change. We check how you are doing and adjust the plan over time.',
  },
  {
    title: 'More than hormones',
    text: 'Sleep, bone health and cardiovascular risk are part of the same visit.',
  },
]

export default function HRTClonePage() {
  return (
    <PracticePage>
      <PageHero
        title="Menopause and hormone health"
        lede="Perimenopause and menopause can affect sleep, mood, comfort and sex for years. We evaluate first, and prescribe hormone therapy when it is indicated for you."
        media={{ slots: ['hormone-health-hero', 'hormone-health'], alt: '', wide: true, wideSlots: ['hormone-health-wide'], position: 'center 35%', tall: true, tallSlots: ['hormone-health-tall'], tallPosition: '50% 60%' }}
      >
        <HeroActions />
      </PageHero>

      <Split
        title="Symptoms patients bring to us"
        intro={
          <p>
            These are often dismissed as part of getting older. They are
            treatable, and they are a good reason to make an appointment.
          </p>
        }
      >
        <RuledList items={SYMPTOMS} columns={2} className="border-b border-outline-variant" />
      </Split>

      {/* ---------- Stages ---------- */}
      <section className="bg-surface-container-lowest border-y border-outline-variant/50">
        <div className={`${WRAP} py-14 md:py-24`}>
          <Rise>
            <h2 className={`${H2} max-w-3xl`}>Perimenopause, menopause and sexual health</h2>
          </Rise>
          <div className="mt-8 md:mt-12 grid md:grid-cols-3 md:gap-x-12">
            {STAGES.map((s, i) => (
              <Rise key={s.label} delay={i * 100} className="relative pt-6 pb-8">
                <span className="draw absolute inset-x-0 top-0 h-px bg-outline" />
                <h3 className="font-headline text-2xl leading-snug">{s.label}</h3>
                <p className="mt-3 text-on-surface-variant leading-relaxed">{s.text}</p>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Approach ---------- */}
      <section className="bg-primary text-on-primary">
        <div className={`${WRAP} py-14 md:py-24 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
          <Rise>
            <h2 className={H2}>How we approach treatment</h2>
            <p className="mt-5 md:mt-6 max-w-md text-on-primary/80 text-[1.0625rem] md:text-lg leading-relaxed">
              Hormone therapy is offered when it is indicated. It is never the
              default.
            </p>
          </Rise>
          <dl className="mt-9 lg:mt-0 grid sm:grid-cols-2 sm:gap-x-12">
            {APPROACH.map((a, i) => (
              <Rise key={a.title} delay={(i % 2) * 90} className="relative pt-6 pb-7">
                <span className="draw absolute inset-x-0 top-0 h-px bg-on-primary/30" />
                <dt className="font-headline text-xl leading-snug">{a.title}</dt>
                <dd className="mt-2 text-on-primary/75 leading-relaxed">{a.text}</dd>
              </Rise>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Shop cross-link ---------- */}
      <Split
        title="From our shop"
        intro={
          <p>
            Our physicians pick a small set of supplements and comfort
            products for each stage. None of it is sponsored.
          </p>
        }
      >
        <div className="border-b border-outline-variant">
          {STAGES.map((s, i) => (
            <Rise key={s.label} delay={i * 70} className="relative">
              <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
              <a href={s.shop} className="group flex items-center justify-between gap-6 py-5">
                <span className="font-headline text-xl md:text-2xl leading-snug"><span className="link-draw">{s.label}</span></span>
                <span className="flex items-center gap-2 text-sm font-medium text-primary whitespace-nowrap">
                  Shop
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </span>
              </a>
            </Rise>
          ))}
        </div>
      </Split>

      <FAQSection
        heading="Menopause questions we hear most"
        intro="General guidance on hormonal change and treatment. Whether hormone therapy is right for you depends on your own history, and that is the conversation to have with your physician."
        items={HRT_FAQS}
      />

      <Closing title="You don’t have to wait it out.">
        <p>Tell us your symptoms and we will tell you whether treatment makes sense for you.</p>
      </Closing>
    </PracticePage>
  )
}
