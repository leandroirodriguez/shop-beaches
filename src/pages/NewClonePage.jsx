// New Patients page for the practice site. Also hosts the #appointment
// section that every "Request an appointment" button points at.

import { useEffect } from 'react'
import { PracticePage, PageHero, Button, ArrowLink, Split, Closing, Rise } from '../components/practice/kit'
import { PHONE, TEXT, LEDE } from '../components/practice/tokens'
import InsuranceCheck from '../components/practice/InsuranceCheck'
import { KLARA_URL, nudgeKlara } from '../klara.js'


const CONTACT_METHODS = [
  {
    label: 'Call',
    value: PHONE.label,
    href: PHONE.href,
    text: 'Our front desk schedules first visits during office hours.',
  },
  {
    label: 'Text',
    value: TEXT.label,
    href: TEXT.href,
    text: 'We reply through Klara, our HIPAA-compliant messaging platform.',
  },
  {
    label: 'Message',
    value: 'Send a secure message',
    href: KLARA_URL,
    klara: true,
    text: 'Opens our secure message window. No phone call needed.',
  },
]

const VISIT_STEPS = [
  {
    title: 'Fill out your forms at home',
    text: 'Download the new patient package below and complete it where your records and medication list are close by.',
  },
  {
    title: 'Arrive 15 to 20 minutes early',
    text: 'That gives us time to verify your information and start your visit on schedule.',
  },
  {
    title: 'Bring your previous records',
    text: 'Prior medical records give your physician your history at the first visit.',
  },
]

// Real PDFs hosted on the live TopLine MD site. Filenames are verbatim,
// including the "Relase" typo in the medical-records URL (the corrected
// spelling 404s).
const FORMS_BASE = 'https://www.toplinemd.com/beaches-obgyn/wp-content/uploads/sites/166/2021/06'
const FORMS = [
  { name: 'New Patient Package', note: 'The complete intake packet for your first visit.', href: `${FORMS_BASE}/New-Patient-Package-1.pdf` },
  { name: 'Medical Records Release Authorization', note: 'Lets us request records from your previous providers.', href: `${FORMS_BASE}/Medical-Records-Relase.pdf` },
  { name: 'Minor Consent Form', note: 'Required for patients under 18.', href: `${FORMS_BASE}/Minor-Consent.pdf` },
  { name: 'Baptist Medical Center Beaches Campus Map', note: 'Where to park and enter at the hospital.', href: `${FORMS_BASE}/bchCampusMap.pdf` },
  { name: 'Privacy Notice', note: 'How your health information is protected and used.', href: `${FORMS_BASE}/Privacy-Notice.pdf` },
]

export default function NewClonePage() {
  // On a cross-route load to /newclone#appointment the browser's native
  // fragment scroll fires before React renders the section, so scroll
  // ourselves after mount. (Same-page hash clicks still scroll natively.)
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: 'smooth' })
    })
  }, [])

  // When the "Send a secure message" row scrolls into view, the Message us
  // button in the corner shows itself once, so the two read as one thing.
  useEffect(() => {
    const row = document.querySelector('[data-klara="open"]')
    if (!row || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      nudgeKlara()
      io.disconnect()
    }, { threshold: 0.9 })
    io.observe(row)
    return () => io.disconnect()
  }, [])

  return (
    <PracticePage>
      <PageHero
        title="New patients"
        lede="Call, text or message us to book your first visit at our Jacksonville Beach obstetrics and gynecology practice. Fill out your forms at home and bring them with you."
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-x-7 gap-y-3">
          <Button href="#appointment" className="w-full sm:w-auto">Request an appointment</Button>
          <ArrowLink href="#insurance">Check your insurance</ArrowLink>
        </div>
      </PageHero>

      <Split
        id="appointment"
        title="Request an appointment"
        intro={
          <p>
            Messages sent on weekdays are usually answered the same day.
            Weekend messages are returned Monday morning.
          </p>
        }
      >
        <div className="border-b border-outline-variant">
          {CONTACT_METHODS.map((m, i) => (
            <Rise key={m.label} delay={i * 70} className="relative">
              <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
              <a
                href={m.href}
                {...(m.klara ? { 'data-klara': 'open', target: '_blank', rel: 'noopener' } : {})}
                className="group grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-x-4 py-6"
              >
                <span className="text-sm text-on-surface-variant">{m.label}</span>
                <span>
                  <span className="block font-headline text-2xl md:text-[1.75rem] leading-tight text-primary">
                    <span className="link-draw">{m.value}</span>
                  </span>
                  <span className="mt-1.5 block text-on-surface-variant leading-relaxed">{m.text}</span>
                </span>
                <span aria-hidden="true" className="text-primary transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </a>
            </Rise>
          ))}
        </div>
      </Split>

      <Split
        className="bg-surface-container-lowest border-y border-outline-variant/50"
        title="Before your first visit"
      >
        <ol>
          {VISIT_STEPS.map((s, i) => (
            <Rise as="li" key={s.title} delay={i * 70} className="relative grid grid-cols-[2.5rem_1fr] gap-x-3 pt-6 pb-7">
              <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
              <span className="font-headline text-2xl text-secondary" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="font-headline text-xl md:text-[1.4rem] leading-snug">{s.title}</h3>
                <p className="mt-2 text-on-surface-variant leading-relaxed">{s.text}</p>
              </div>
            </Rise>
          ))}
        </ol>
      </Split>

      <Split
        id="insurance"
        title="Insurance"
        intro={
          <>
            <p>
              We are in network with most major plans in the Jacksonville
              area. Type the plan name from your card to see where it stands
              on our list.
            </p>
            <p>
              Whatever the list says, we confirm your active coverage before
              your first visit.
            </p>
          </>
        }
      >
        <InsuranceCheck />
      </Split>

      <Split
        className="bg-surface-container-lowest border-y border-outline-variant/50"
        title="Forms"
        intro={<p>Each opens as a PDF you can print or save.</p>}
      >
        <div className="border-b border-outline-variant">
          {FORMS.map((f, i) => (
            <Rise key={f.name} delay={i * 50} className="relative">
              <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
              <a
                href={f.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 py-5"
              >
                <span className="flex-1">
                  <span className="block font-headline text-xl leading-snug"><span className="link-draw">{f.name}</span></span>
                  <span className="mt-1 block text-sm text-on-surface-variant">{f.note}</span>
                </span>
                <svg
                  width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                  aria-hidden="true"
                  className="shrink-0 text-primary transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  <path d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </Rise>
          ))}
        </div>
      </Split>

      <Closing title="Ready to book?" href="#appointment">
        <p className={LEDE}>We are accepting new patients at both offices.</p>
      </Closing>
    </PracticePage>
  )
}
