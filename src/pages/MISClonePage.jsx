// Minimally Invasive Surgery page for the practice site. The da Vinci
// pictures and video here are product photography of the system itself.

import { useEffect, useRef } from 'react'
import FAQSection from '../components/FAQSection'
import { PracticePage, PageHero, HeroActions, Split, Entries, RuledList, Closing, Rise } from '../components/practice/kit'
import { WRAP, H2 } from '../components/practice/tokens'
import { MIS_FAQS } from '../content/faqs'

const CONDITIONS = [
  'Abnormal uterine bleeding',
  'Heavy menstrual bleeding',
  'Pelvic pain',
  'Uterine fibroids',
  'Endometriosis',
  'Polyps',
]

const BENEFITS = [
  { title: 'Less pain', text: 'Smaller incisions hurt less afterward.' },
  { title: 'Less blood loss', text: 'Precise technique reduces blood loss during surgery.' },
  { title: 'Lower infection risk', text: 'Fewer and smaller entry points lower the chance of a surgical-site infection.' },
  { title: 'Shorter stays', text: 'Many procedures are outpatient or need only a brief hospital stay.' },
  { title: 'Faster recovery', text: 'Most patients are back to normal activity sooner than after open surgery.' },
]

const PROCEDURES = [
  { title: 'Endometrial ablation', text: 'A hysteroscopic treatment of the uterine lining for heavy menstrual bleeding. No incisions.' },
  { title: 'Total laparoscopic hysterectomy', text: 'Removal of the uterus and cervix through a few small abdominal incisions.' },
  { title: 'Laparoscopic supracervical hysterectomy', text: 'Removal of the uterus while leaving the cervix in place, for the patients it suits.' },
  { title: 'Tubal ligation', text: 'Permanent contraception, done laparoscopically as a short outpatient procedure.' },
  { title: 'Advanced hysteroscopy', text: 'A slender camera finds polyps, fibroids and other causes of abnormal bleeding, and often treats them in the same visit.' },
  { title: 'Advanced and single-incision laparoscopy', text: 'Complex pelvic surgery through incisions measured in millimeters, sometimes a single one at the navel.' },
  { title: 'Robotic (da Vinci) assisted laparoscopy', text: 'Robotic instruments follow the surgeon’s hands with precise, tremor-free movement.' },
  { title: 'Robotic (da Vinci) hysterectomy', text: 'Hysterectomy with wristed instruments and 3D vision, through small incisions.' },
]

const DAVINCI_SHOTS = [
  { src: '/davinci/xi-front.jpg', alt: 'The da Vinci Xi surgical system patient cart', caption: 'The da Vinci Xi patient cart' },
  { src: '/davinci/instrument.jpg', alt: 'A wristed da Vinci instrument articulating at its tip', caption: 'Wristed instruments bend further than a human hand' },
]

// Plays only while on screen, and not at all for visitors who asked for
// reduced motion or data saving; they see the still frame.
function BrollVideo() {
  const ref = useRef(null)
  useEffect(() => {
    const video = ref.current
    if (!video || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    // Tablets and desktops already play this footage at the top of the page;
    // here they keep the still frame so the same clip does not run twice.
    if (window.matchMedia('(min-width: 768px)').matches) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!video.src) video.src = '/davinci/broll.mp4'
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }, { rootMargin: '200px' })
    io.observe(video)
    return () => io.disconnect()
  }, [])
  return (
    <video
      ref={ref}
      poster="/davinci/arms-fan.jpg"
      muted
      loop
      playsInline
      preload="none"
      aria-label="Close-up footage of the da Vinci system’s arms moving"
      className="w-full h-full object-cover"
    />
  )
}

export default function MISClonePage() {
  return (
    <PracticePage>
      <PageHero
        title="Minimally Invasive Surgery in Jacksonville Beach, Florida"
        lede="Laparoscopic, hysteroscopic and da Vinci robotic surgery through small incisions, performed by your own physician."
        media={{
          video: '/davinci/broll.mp4',
          poster: '/davinci/arms-fan.jpg',
          alt: 'Close-up footage of the da Vinci system’s arms moving',
          wide: true,
          tint: true,
          tall: true,
          tallSlots: ['surgery-tall'],
          tallPosition: '40% 100%',
        }}
      >
        <HeroActions />
      </PageHero>

      <Split
        title="Conditions we operate for"
        intro={
          <p>
            When one of these needs surgery, our physicians start with the
            least invasive option that will work. Incisions are measured in
            millimeters, so you spend less time in the hospital and recover
            sooner.
          </p>
        }
      >
        <RuledList items={CONDITIONS} columns={2} className="border-b border-outline-variant" />
      </Split>

      <Split
        className="bg-surface-container-lowest border-y border-outline-variant/50"
        title="Why smaller incisions matter"
      >
        <Entries items={BENEFITS} columns={2} />
      </Split>

      {/* ---------- da Vinci ---------- */}
      <section className="bg-primary text-on-primary">
        <div className={`${WRAP} py-14 md:py-24`}>
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <Rise>
              <h2 className={H2}>Your surgeon controls every movement of the robot.</h2>
              <div className="mt-5 md:mt-6 max-w-xl space-y-4 text-on-primary/80 text-[1.0625rem] md:text-lg leading-relaxed">
                <p>
                  Our surgeons perform robotic-assisted procedures with the
                  da Vinci system at Baptist Beaches. The surgeon works from a
                  console, and the system turns their hand movements into
                  small, tremor-free movements of wristed instruments.
                </p>
                <p>
                  The incisions are about the size of a dime, and the surgeon
                  sees the field in 3D high definition.
                </p>
              </div>
            </Rise>
            <Rise delay={120} className="mt-9 lg:mt-0 -mx-5 md:mx-0 aspect-[16/10] overflow-hidden bg-[#dfe3e6]">
              <BrollVideo />
            </Rise>
          </div>

          <div className="mt-5 md:mt-8 grid sm:grid-cols-2 gap-5 md:gap-8">
            {DAVINCI_SHOTS.map((s, i) => (
              <Rise as="figure" key={s.src} delay={i * 100}>
                <div className="aspect-[10/7] overflow-hidden bg-white">
                  <img src={s.src} alt={s.alt} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <figcaption className="mt-3 text-sm text-on-primary/75">{s.caption}</figcaption>
              </Rise>
            ))}
          </div>

          <Rise className="mt-10 md:mt-14 pt-7 border-t border-on-primary/25 max-w-3xl space-y-4 text-on-primary/80 leading-relaxed">
            <p>
              Worldwide, more than 20 million patients have had da Vinci
              surgery across more than 70 types of procedure, and the system
              has been in clinical use for over 25 years.
            </p>
            <p>
              The da Vinci system never operates on its own. Depending on your
              procedure, robotic-assisted surgery may mean less pain and a
              shorter recovery than open surgery. As with any operation,
              serious complications can occur. Your physician will help you
              weigh the risks and benefits for your situation.
            </p>
          </Rise>
        </div>
      </section>

      <Split title="Procedures we perform">
        <Entries items={PROCEDURES} columns={2} />
      </Split>

      <FAQSection
        heading="Questions patients ask before surgery"
        intro="General guidance on gynecologic surgery at our practice. Recovery times and candidacy vary, and your surgeon will give you specifics for your own procedure."
        items={MIS_FAQS}
      />

      <Closing title="Not sure whether surgery is right for you?">
        <p>We will go through every option with you, surgical and not.</p>
      </Closing>
    </PracticePage>
  )
}
