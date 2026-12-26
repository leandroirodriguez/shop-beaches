// Contact page for the practice site: phone, hours and both offices.

import { PracticePage, PageHero, HeroActions, Closing, Rise, ArrowLink } from '../components/practice/kit'
import { PHONE, TEXT, WRAP, H2 } from '../components/practice/tokens'

const LOCATIONS = [
  {
    name: 'Jacksonville Beach',
    address: ['1577 Roberts Drive, Suite 323', 'Jacksonville Beach, FL 32250'],
    query: '1577 Roberts Drive Suite 323, Jacksonville Beach, FL 32250',
  },
  {
    name: 'RG Skinner Parkway',
    address: ['9010 RG Skinner Parkway, Suite 102', 'Jacksonville, FL 32256'],
    query: '9010 RG Skinner Parkway Suite 102, Jacksonville, FL 32256',
  },
]

const CHANNELS = [
  { label: 'Phone', value: PHONE.label, href: PHONE.href },
  { label: 'Text', value: TEXT.label, href: TEXT.href },
  { label: 'Fax', value: '(904) 249-3638', href: null },
]

const HOURS = [
  { days: 'Monday to Thursday', times: ['9:00am to 12:00pm', '2:00pm to 5:00pm'] },
  { days: 'Friday', times: ['9:00am to 12:00pm'] },
  { days: 'Saturday and Sunday', times: ['Closed'] },
]

export default function ContactClonePage() {
  return (
    <PracticePage>
      <PageHero
        title="Contact and locations"
        lede="Two offices, in Jacksonville Beach and on RG Skinner Parkway in Jacksonville. Call or text us Monday through Friday."
        media={{
          video: '/hero/jax-flyover.mp4',
          poster: '/hero/jax-beach.jpg',
          alt: 'Jacksonville Beach and its pier seen from above the dunes',
          wide: true,
        }}
      >
        <HeroActions />
      </PageHero>

      {/* ---------- Reach us / hours ---------- */}
      <section>
        <div className={`${WRAP} py-14 md:py-24 grid lg:grid-cols-2 gap-14 lg:gap-20`}>
          <div>
            <Rise><h2 className={H2}>Reach us</h2></Rise>
            <div className="mt-7 border-b border-outline-variant">
              {CHANNELS.map((c, i) => (
                <Rise key={c.label} delay={i * 70} className="relative flex items-baseline gap-5 py-5">
                  <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
                  <span className="w-14 shrink-0 text-sm text-on-surface-variant">{c.label}</span>
                  {c.href ? (
                    <a href={c.href} className="font-headline text-[1.7rem] md:text-3xl text-primary"><span className="link-draw">{c.value}</span></a>
                  ) : (
                    <span className="font-headline text-[1.7rem] md:text-3xl text-on-surface-variant">{c.value}</span>
                  )}
                </Rise>
              ))}
            </div>
            <p className="mt-6 text-on-surface-variant leading-relaxed max-w-md">
              Texts are answered through Klara, our HIPAA-compliant messaging
              platform: the same day on weekdays, and Monday morning for
              weekend messages.
            </p>
          </div>

          <div>
            <Rise><h2 className={H2}>Office hours</h2></Rise>
            <dl className="mt-7 border-b border-outline-variant">
              {HOURS.map((h, i) => (
                <Rise key={h.days} delay={i * 70} className="relative flex items-baseline justify-between gap-6 py-5">
                  <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
                  <dt className="font-headline text-xl">{h.days}</dt>
                  <dd className="text-on-surface-variant text-right">
                    {h.times.map(t => <span key={t} className="block">{t}</span>)}
                  </dd>
                </Rise>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- Locations ---------- */}
      <section className="bg-surface-container-lowest border-y border-outline-variant/50">
        <div className={`${WRAP} py-14 md:py-24`}>
          <Rise><h2 className={H2}>Our two offices</h2></Rise>
          <div className="mt-8 md:mt-12 grid md:grid-cols-2 gap-10 md:gap-8">
            {LOCATIONS.map((l, i) => (
              <Rise key={l.name} delay={i * 100}>
                <iframe
                  title={`Map to our ${l.name} office`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(l.query)}&z=14&output=embed`}
                  className="block w-full h-64 md:h-80 border-0 bg-surface-container"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <h3 className="mt-5 font-headline text-2xl">{l.name}</h3>
                <p className="mt-2 text-on-surface-variant leading-relaxed">
                  {l.address[0]}<br />{l.address[1]}
                </p>
                <ArrowLink
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(l.query)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2"
                >
                  Get directions
                </ArrowLink>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      <Closing title="New here?" href="/newclone" cta="New patient information">
        <p>Forms, what to bring and how to book your first visit.</p>
      </Closing>
    </PracticePage>
  )
}
