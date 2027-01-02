// Practice home page — a redesign of toplinemd.com/beaches-obgyn in the
// shop's coastal palette and type system. Header and footer come from
// PracticeChrome unchanged.

import { useState } from 'react'
import { APPOINTMENT_URL } from '../components/PracticeChrome'
import { PracticePage, PageHero, HeroActions, Rise, Button, ArrowLink, CallOrText } from '../components/practice/kit'
import { WRAP, H2, LEDE } from '../components/practice/tokens'
import DayAtSea from '../components/practice/DayAtSea'
import { QUOTES, REVIEWS_URL, useGoogleRating, useRotatingQuote } from '../content/reviews'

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

// Small portraits of everyone now seeing patients, right under the hero:
// patients here often know the doctors by sight. Each opens that
// provider's bio on the About page.
function ProviderStrip() {
  const current = CLINICIANS.filter(d => !d.note)
  return (
    <nav aria-label="Our providers" className="border-b border-outline-variant/50 bg-surface-container-lowest">
      <div className={`${WRAP} py-6 md:py-8`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="text-sm text-on-surface-variant">Seven physicians and three nurse practitioners</p>
          <ArrowLink href="/aboutclone" className="text-sm">Meet them</ArrowLink>
        </div>
        <div className="strip mt-4 -mx-5 px-5 md:mx-0 md:px-0 flex md:grid md:grid-cols-10 gap-3 overflow-x-auto md:overflow-visible">
          {current.map((d, i) => (
            <a
              key={d.slug}
              href={`/aboutclone#${d.slug}`}
              className="group hero-in shrink-0 w-[5.5rem] md:w-auto"
              style={{ '--d': `${300 + i * 45}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden bg-surface-container">
                <img
                  src={`/providers/${d.slug}.jpg`}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>
              <p className="mt-2 text-xs leading-tight whitespace-nowrap text-on-surface-variant group-hover:text-primary transition-colors">
                {d.credentials === 'APRN' ? `${d.name.split(' ').pop()}, APRN` : `Dr. ${d.name.split(' ').pop()}`}
              </p>
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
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
  const reviews = useGoogleRating()
  const featured = useRotatingQuote()
  // Animate only quotes a reader asked for, not the first pick on load
  const [moved, setMoved] = useState(false)

  return (
    <PracticePage>
      <PageHero
        home
        title="Your physicians. Your neighbors."
        lede="Independent, physician-owned women’s healthcare in Jacksonville Beach since 1997."
        media={{
          slots: ['home-walkway', 'home-hero'],
          video: '/hero/jax-flyover.mp4',
          poster: '/hero/jax-beach.jpg',
          alt: 'A dune walkover down to the ocean at Jacksonville Beach at dusk',
          focus: '62% 85%',
          wide: true,
          wideSlots: ['home-wide'],
          position: 'center 70%',
          tall: true,
          tallSlots: ['home-tall'],
          tallPosition: '40% 100%',
        }}
      >
        <HeroActions />
      </PageHero>

      {/* ---------- The faces, right under the hero ---------- */}
      <ProviderStrip />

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
                <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="text-primary link-draw">
                  {reviews.rating} out of 5 from {reviews.count} Google reviews
                </a>
              </dd>
            </Rise>
          </dl>
        </div>
      </section>

      {/* ---------- A patient review ---------- */}
      <section className="bg-primary text-on-primary">
        <Rise className={`${WRAP} py-14 md:py-24`}>
          {/* Every quote sits in the same grid cell, so the block is always
              as tall as the longest one and the button never moves. Only
              the current one is visible or read out. */}
          <div className="grid max-w-4xl" aria-live="polite">
            {QUOTES.map((q, i) => (
              <blockquote
                key={i}
                aria-hidden={i !== featured.index}
                className={`[grid-area:1/1] self-center ${i === featured.index ? (moved ? 'quote-in' : '') : 'invisible'}`}
              >
                <p className="font-headline text-[1.6rem] md:text-[2.5rem] leading-[1.25]">
                  &ldquo;{q.quote}&rdquo;
                </p>
                <footer className="mt-6 text-on-primary/75">Google review{q.about ? `, about ${q.about}` : ''}</footer>
              </blockquote>
            ))}
          </div>
          {featured.many && (
            <button
              type="button"
              onClick={() => { setMoved(true); featured.next() }}
              className="group mt-5 inline-flex items-center gap-2 py-2 text-on-primary font-medium"
            >
              <span className="link-draw">Read another review</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </button>
          )}
          <p className="mt-10 pt-6 border-t border-on-primary/25 text-on-primary/85">
            Rated {reviews.rating} out of 5 across {reviews.count} Google reviews.{' '}
            <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 py-2 text-on-primary font-medium">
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
            <p className="mt-3"><ArrowLink href="/newclone#insurance">Check your insurance</ArrowLink></p>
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
