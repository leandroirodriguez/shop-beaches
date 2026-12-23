// Practice home page — a redesign of toplinemd.com/beaches-obgyn in the
// shop's coastal palette and type system. Header and footer come from
// PracticeChrome unchanged.

import { useRef } from 'react'
import { APPOINTMENT_URL } from '../components/PracticeChrome'
import { PracticePage, PageHero, HeroActions, Rise, Button, ArrowLink, CallOrText } from '../components/practice/kit'
import { WRAP, H2, LEDE } from '../components/practice/tokens'
import DayAtSea from '../components/practice/DayAtSea'

// Seven practicing physicians, three nurse practitioners, and the founding
// physician, who retired in August 2026. `slug` is the anchor on /aboutclone.
const CLINICIANS = [
  { name: 'Leandro Rodriguez', slug: 'rodriguez', credentials: 'MD, FACOG', line: 'Gynecologic ultrasound and minimally invasive procedures. Past Chief of the Medical Staff at Baptist Beaches. Sees patients in English and Spanish.' },
  { name: 'Rebekah Richmond', slug: 'richmond', credentials: 'MD, FACOG', line: 'Hormone replacement and contraceptive management. Past Chair of Women & Children Services at Baptist Beaches.' },
  { name: 'Laura Peter', slug: 'peter', credentials: 'DO, FACOG', line: 'Osteopathic physician in obstetrics and gynecology. Current Chair of Women & Children Services at Baptist Beaches.' },
  { name: 'Kimberly Manek', slug: 'manek', credentials: 'MD, FACOG', line: 'Obstetric and gynecologic care for patients at every stage of life.' },
  { name: 'Anita Patel', slug: 'patel', credentials: 'MD, FACOG', line: 'Obstetrics, minimally invasive surgery, abnormal uterine bleeding, pelvic pain and menopause care.' },
  { name: 'Joana Fischer', slug: 'fischer', credentials: 'MD', line: 'Menstrual health and family planning. Sees patients in English and Spanish.' },
  { name: 'Rakiya Miller', slug: 'miller', credentials: 'MD, FACOG', line: 'Minimally invasive gynecology. AAGL Excellence Award recipient.' },
  { name: 'Malinda Moussa', slug: 'moussa', credentials: 'APRN', line: 'Women’s health nurse practitioner. With the practice since 2000.' },
  { name: 'Gabrielle Ahrens', slug: 'ahrens', credentials: 'APRN', line: 'Labor, delivery and postpartum care. DAISY Award recipient, 2024.' },
  { name: 'Katherine Dorsey', slug: 'dorsey', credentials: 'APRN', line: 'Leads our wellness and weight-loss program.' },
  { name: 'John Bordelon', slug: 'bordelon', credentials: 'MD, FACOG', line: 'Founding physician of Beaches OBGYN.', note: 'Retired August 2026' },
]

const REVIEWS = { rating: '4.8', count: '1,517', url: 'https://share.google/FYrlh9BwE5FjjqBus' }

// One real 5-star Google review, chosen because it names the physician and
// says something specific.
const FEATURED_REVIEW = {
  quote: 'He is very methodical and does a great job with simple procedures as well as robotic surgeries. Although he has a lot of patients, he never seems to be in a hurry to get you out the door.',
  author: 'Google review, about Dr. Rodriguez',
}

const FACTS = [
  { label: 'Founded', value: '1997' },
  { label: 'Deliveries', value: 'Baptist Medical Center Beaches' },
  { label: 'Offices', value: 'Jacksonville Beach and RG Skinner Parkway' },
  { label: 'Languages', value: 'English and Spanish' },
]

const OFFICES = [
  { name: 'Jacksonville Beach', street: '1577 Roberts Drive, Suite 323', city: 'Jacksonville Beach, FL 32250' },
  { name: 'RG Skinner Parkway', street: '9010 RG Skinner Parkway, Suite 102', city: 'Jacksonville, FL 32256' },
]

export default function MainClonePage() {
  const trackRef = useRef(null)

  function scrollTrack(dir) {
    const el = trackRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <PracticePage>
      <PageHero
        home
        title="OBGYN care at the Beaches, from the doctors who own the practice."
        lede="Seven physicians and three nurse practitioners. We deliver at Baptist Medical Center Beaches and see patients at two Jacksonville offices, in English and Spanish."
        media={{
          slots: ['home-hero'],
          video: '/hero/jax-flyover.mp4',
          poster: '/hero/jax-beach.jpg',
          alt: 'Jacksonville Beach and its pier seen from above the dunes',
        }}
      >
        <HeroActions />
      </PageHero>

      {/* ---------- Services, as a day at the ocean ---------- */}
      <DayAtSea />

      {/* ---------- Ownership ---------- */}
      <section className="bg-surface-container-lowest border-y border-outline-variant/50">
        <div className={`${WRAP} py-14 md:py-24 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20`}>
          <Rise>
            <h2 className={H2}>Owned by its physicians since 1997.</h2>
            <div className={`mt-6 max-w-xl space-y-4 ${LEDE}`}>
              <p>
                Beaches OBGYN is not part of a hospital system or a
                private-equity group. The doctors who own the practice are the
                ones who see you.
              </p>
              <p>
                Three of them have chaired Women &amp; Children Services at
                Baptist Medical Center Beaches or led its medical staff.
                Malinda Moussa, APRN, has cared for patients here since 2000.
              </p>
            </div>
            <ArrowLink href="/aboutclone" className="mt-5">About the practice</ArrowLink>
          </Rise>

          <dl className="mt-10 lg:mt-2">
            {FACTS.map((f, i) => (
              <Rise key={f.label} delay={i * 70} className="relative flex gap-6 py-4">
                <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
                <dt className="w-24 shrink-0 text-sm text-on-surface-variant pt-0.5">{f.label}</dt>
                <dd className="font-headline text-xl leading-snug">{f.value}</dd>
              </Rise>
            ))}
            <Rise delay={FACTS.length * 70} className="relative flex gap-6 py-4">
              <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
              <dt className="w-24 shrink-0 text-sm text-on-surface-variant pt-0.5">Reviews</dt>
              <dd className="font-headline text-xl leading-snug">
                <a href={REVIEWS.url} target="_blank" rel="noopener noreferrer" className="text-primary link-draw">
                  {REVIEWS.rating} out of 5 from {REVIEWS.count} Google reviews
                </a>
              </dd>
            </Rise>
          </dl>
        </div>
      </section>

      {/* ---------- Clinicians ---------- */}
      <section id="physicians" className="scroll-mt-28 overflow-hidden">
        <div className={`${WRAP} py-14 md:py-24`}>
          <Rise className="flex items-end justify-between gap-6">
            <div>
              <h2 className={H2}>Our physicians and nurse practitioners</h2>
              <ArrowLink href="/aboutclone" className="mt-3">Read their full bios</ArrowLink>
            </div>
            <div className="hidden md:flex gap-3 pb-2">
              {[[-1, 'Previous providers', '←'], [1, 'Next providers', '→']].map(([dir, label, glyph]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => scrollTrack(dir)}
                  aria-label={label}
                  className="w-12 h-12 rounded-full border border-outline-variant text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-colors duration-300"
                >
                  {glyph}
                </button>
              ))}
            </div>
          </Rise>

          <Rise
            className="mt-9 md:mt-12 -mx-5 md:mx-0"
          >
            <div
              ref={trackRef}
              className="strip flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory px-5 md:px-0 scroll-pl-5 md:scroll-pl-0"
            >
              {CLINICIANS.map(d => (
                <a key={d.name} href={`/aboutclone#${d.slug}`} className="group snap-start shrink-0 w-[68vw] max-w-[17rem] md:w-72 md:max-w-none">
                  <div className="aspect-[4/5] overflow-hidden bg-surface-container">
                    <img
                      src={`/providers/${d.slug}.jpg`}
                      alt={`Portrait of ${d.name}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 className="mt-4 font-headline text-xl leading-snug">
                    <span className="link-draw">{d.name}</span>
                    <span className="text-on-surface-variant text-base">, {d.credentials}</span>
                  </h3>
                  <p className="mt-1.5 text-sm text-on-surface-variant leading-relaxed">{d.line}</p>
                  {d.note && <p className="mt-1.5 text-sm text-secondary">{d.note}</p>}
                </a>
              ))}
            </div>
          </Rise>
        </div>
      </section>

      {/* ---------- A patient review ---------- */}
      <section className="bg-primary text-on-primary">
        <Rise className={`${WRAP} py-14 md:py-24`}>
          <blockquote className="max-w-4xl">
            <p className="font-headline text-[1.6rem] md:text-[2.5rem] leading-[1.25]">
              &ldquo;{FEATURED_REVIEW.quote}&rdquo;
            </p>
            <footer className="mt-6 text-on-primary/75">{FEATURED_REVIEW.author}</footer>
          </blockquote>
          <p className="mt-10 pt-6 border-t border-on-primary/25 text-on-primary/85">
            Rated {REVIEWS.rating} out of 5 across {REVIEWS.count} Google reviews.{' '}
            <a href={REVIEWS.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 py-2 text-on-primary font-medium">
              <span className="link-draw">Read them on Google</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </a>
          </p>
        </Rise>
      </section>

      {/* ---------- Offices ---------- */}
      <section className="bg-surface-container">
        <div className={`${WRAP} py-14 md:py-24 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
          <Rise>
            <h2 className={H2}>Accepting new patients at both offices.</h2>
            <CallOrText className={`mt-5 ${LEDE}`} />
            <Button href={APPOINTMENT_URL} className="mt-7 w-full sm:w-auto">Request an appointment</Button>
          </Rise>
          <div className="mt-10 lg:mt-2 grid sm:grid-cols-2 gap-x-10">
            {OFFICES.map((o, i) => (
              <Rise key={o.name} delay={i * 90} className="relative py-5">
                <span className="draw absolute inset-x-0 top-0 h-px bg-outline" />
                <h3 className="font-headline text-xl">{o.name}</h3>
                <p className="mt-2 text-on-surface-variant leading-relaxed">{o.street}<br />{o.city}</p>
              </Rise>
            ))}
            <Rise delay={180} className="relative py-5 sm:col-span-2">
              <span className="draw absolute inset-x-0 top-0 h-px bg-outline" />
              <h3 className="font-headline text-xl">Hours</h3>
              <p className="mt-2 text-on-surface-variant leading-relaxed">
                Monday to Thursday, 9:00am to 12:00pm and 2:00pm to 5:00pm<br />
                Friday, 9:00am to 12:00pm
              </p>
              <ArrowLink href="/contactclone" className="mt-2">Maps and directions</ArrowLink>
            </Rise>
          </div>
        </div>
      </section>
    </PracticePage>
  )
}
