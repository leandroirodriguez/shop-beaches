// Obstetrics page for the practice site, plus a showcase of the Beaches
// OBGYN Prenatal Guide app.

import FAQSection from '../components/FAQSection'
import { PracticePage, PageHero, HeroActions, Split, Entries, AppShowcase, Closing, Rise } from '../components/practice/kit'
import { WRAP, H2, LEDE } from '../components/practice/tokens'
import { OB_FAQS } from '../content/faqs'

// The postpartum entry follows the practice's own wording in the approved
// FAQ (src/content/faqs.js) — keep the two in step.
const CARE = [
  {
    title: 'Prenatal visits',
    text: 'Regular visits with your obstetrician from your first positive test, with ultrasounds in the first and second trimesters and routine labs that screen for complications and genetic conditions.',
  },
  {
    title: 'A delivery team you have met',
    text: 'During your prenatal visits you meet each physician who delivers for the practice. Whoever is on call when you go into labor is someone you have already seen.',
  },
  {
    title: 'Delivery at Baptist Beaches',
    text: 'We deliver at Baptist Medical Center Beaches, in renovated private suites with a rocking chair and a sleeper sofa for your partner. The unit handles labor, delivery and postpartum care.',
  },
  {
    title: 'After the birth',
    text: 'Nearly every patient is seen at around six weeks. After a cesarean, elevated blood pressure or any complication, we usually see you within the first one to two weeks.',
  },
]

const DELIVERY_TEAM = [
  { name: 'Leandro Rodriguez', credentials: 'MD, FACOG', slug: 'rodriguez' },
  { name: 'Laura Peter', credentials: 'DO, FACOG', slug: 'peter' },
  { name: 'Kimberly Manek', credentials: 'MD, FACOG', slug: 'manek' },
  { name: 'Anita Patel', credentials: 'MD, FACOG', slug: 'patel' },
  { name: 'Joana Fischer', credentials: 'MD', slug: 'fischer' },
  { name: 'Rakiya Miller', credentials: 'MD, FACOG', slug: 'miller' },
]

const APP_SHOTS = [
  { src: '/app/home.png', label: 'Your week', alt: 'Prenatal Guide home screen showing gestational age, due date, and baby size' },
  { src: '/app/timeline.png', label: 'Visit timeline', alt: 'Timeline screen mapping prenatal visits, labs, and ultrasounds week by week' },
  { src: '/app/meds.png', label: 'Medication guide', alt: 'Medication guide screen listing safe options and medications to avoid' },
  { src: '/app/testing.png', label: 'Tests and ultrasounds', alt: 'Screen explaining the nuchal translucency ultrasound and what it measures' },
]

const APP_FEATURES = [
  { title: 'Week-by-week tracker', text: 'Gestational age, a due-date countdown and how your baby is growing, updated every day.' },
  { title: 'Visit timeline', text: 'Every appointment, lab and ultrasound laid out by week, from your first OB visit onward.' },
  { title: 'Medication guide', text: 'Search which everyday medications are safe in each trimester and which to avoid.' },
  { title: 'Tests and ultrasounds', text: 'What each prenatal test and scan measures, when it happens and why.' },
  { title: 'Contraction timer and kick counter', text: 'Along with diet guidance for each stage of pregnancy.' },
  { title: 'Call or message us', text: 'Reach the practice from inside the app when a question comes up.' },
]

export default function OBClonePage() {
  return (
    <PracticePage>
      <PageHero
        title="Obstetrics in Jacksonville Beach, Florida"
        lede="Prenatal care in our offices and delivery at Baptist Medical Center Beaches. You meet every physician who might deliver your baby before the day comes."
        media={{ slots: ['obstetrics-hero', 'obstetrics'], alt: '', wide: true, wideSlots: ['obstetrics-wide'], position: 'center 30%', tall: true, tallSlots: ['obstetrics-tall'], tallPosition: '50% 60%' }}
      >
        <HeroActions />
      </PageHero>

      <Split
        title="What prenatal care looks like here"
        intro={<p>Call as soon as you have a positive test. Most first visits happen between 8 and 10 weeks.</p>}
      >
        <Entries items={CARE} />
      </Split>

      {/* ---------- Delivery team ---------- */}
      <section className="bg-surface-container-lowest border-y border-outline-variant/50">
        <div className={`${WRAP} py-14 md:py-24`}>
          <Rise className="max-w-2xl">
            <h2 className={H2}>The six physicians who deliver</h2>
            <p className={`mt-5 md:mt-6 ${LEDE}`}>
              These six practice obstetrics at Baptist Beaches. You will meet
              each of them during your prenatal visits.
            </p>
          </Rise>
          <div className="mt-9 md:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 md:gap-x-5">
            {DELIVERY_TEAM.map((d, i) => (
              <Rise key={d.name} delay={(i % 6) * 60}>
                <a href={`/aboutclone#${d.slug}`} className="group block">
                  <div className="aspect-[4/5] overflow-hidden bg-surface-container">
                    <img
                      src={`/providers/${d.slug}.jpg`}
                      alt={`Portrait of ${d.name}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 className="mt-3 font-headline text-lg leading-snug"><span className="link-draw">{d.name}</span></h3>
                  <p className="text-sm text-on-surface-variant">{d.credentials}</p>
                </a>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      <AppShowcase
        title="The Prenatal Guide app"
        lede="Our physicians built a free pregnancy app. It follows your pregnancy week by week, using the same schedule of visits and tests we follow in the office."
        shots={APP_SHOTS}
        features={APP_FEATURES}
        action={{ label: 'Open the Prenatal Guide', href: 'https://pregnancy.beachesobgyn.com' }}
      />

      <FAQSection
        heading="Pregnancy questions we hear most"
        intro="General guidance for pregnancy care at our practice. It does not replace advice from your own physician. If something concerns you, call us."
        items={OB_FAQS}
      />

      <Closing title="Pregnant, or planning to be?">
        <p>We see new obstetric patients at both offices.</p>
      </Closing>
    </PracticePage>
  )
}
