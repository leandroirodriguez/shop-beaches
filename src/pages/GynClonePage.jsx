// Gynecology page for the practice site. Service list mirrors the live
// TopLine MD beaches-obgyn/gyn-services page.

import FAQSection from '../components/FAQSection'
import { PracticePage, PageHero, HeroActions, Split, Entries, AppShowcase, Closing, Rise, Button, ArrowLink } from '../components/practice/kit'
import { WRAP, H2, LEDE } from '../components/practice/tokens'
import { GYN_FAQS } from '../content/faqs'

const SERVICES = [
  {
    title: 'Wellness exams',
    text: 'Annual well-woman visits for women 18 and older or who are sexually active, with Pap smears and pelvic exams that catch changes early.',
  },
  {
    title: 'Contraception',
    text: 'The pill, long-acting methods and the options between. We choose with you, based on your health history and your plans.',
  },
  {
    title: 'Sexual health',
    text: 'Confidential care for pain, dryness, changes in desire and STI screening.',
  },
  {
    title: 'Hormone replacement',
    text: 'Hormone therapy for menopausal symptoms when it is indicated, chosen around your symptoms and history.',
    href: '/hrtclone',
    cta: 'Menopause and hormone health',
  },
  {
    title: 'Adolescent gynecology',
    text: 'A first visit for teens that is mostly conversation: periods, development and her questions, at her pace.',
  },
  {
    title: 'Infertility',
    text: 'Evaluation when conceiving is taking longer than you expected, with testing, a timeline and a next step.',
  },
  {
    title: 'Fibroids',
    text: 'Diagnosis and treatment, from monitoring to minimally invasive surgery when symptoms interfere with daily life.',
  },
  {
    title: 'Breast problems',
    text: 'Evaluation of lumps, pain and other changes, with imaging referrals and follow-up on the results.',
  },
]

// Screens of the Wellness app, offered to weight-loss patients (the
// gynecology counterpart to the OB Prenatal Guide app).
const APP_SHOTS = [
  { src: '/app/wellness-profile.png', label: 'Nutrition profile', alt: 'Wellness app nutrition profile: daily calorie target, macro distribution, BMR and TDEE' },
  { src: '/app/wellness-meals.png', label: 'Weekly meal plan', alt: 'Wellness app AI-personalized weekly meal plan with per-day calorie and macro totals' },
  { src: '/app/wellness-recipe.png', label: 'Recipes', alt: 'Wellness app recipe detail with ingredients, instructions, and per-meal macros' },
  { src: '/app/wellness-outcomes.png', label: 'GLP-1 information', alt: 'Wellness app GLP-1 expected outcomes with a 72-week weight projection chart' },
]

const APP_FEATURES = [
  { title: 'Calorie and macro targets', text: 'A daily calorie goal and a protein, carb and fat split, calculated from your own metabolism.' },
  { title: 'Weekly meal plans', text: 'A week of meals built to your targets. Regenerate any day you don’t like.' },
  { title: 'Recipes', text: 'Step-by-step recipes with calories and macros for each meal.' },
  { title: 'GLP-1 information', text: 'What to expect from GLP-1 medications, including dosing and side effects.' },
  { title: 'Progress tracking', text: 'Your weight over time, set against evidence-based projections.' },
  { title: 'Message us', text: 'Reach the practice from inside the app when a question comes up.' },
]

export default function GynClonePage() {
  return (
    <PracticePage>
      <PageHero
        title="Gynecology in Jacksonville Beach, Florida"
        lede="Annual exams, contraception, fibroids, fertility evaluation and breast concerns, for patients from their teens through menopause."
        media={{ slots: ['gynecology-hero', 'gynecology'], alt: '', wide: true, wideSlots: ['gynecology-wide'], position: 'center 35%', tall: true, tallSlots: ['gynecology-tall'], tallPosition: '50% 60%' }}
      >
        <HeroActions />
      </PageHero>

      <Split
        title="From annual exams to fibroids"
        intro={<p>A routine annual visit or something that has been on your mind. Both are good reasons to book.</p>}
      >
        <Entries items={SERVICES} columns={2} />
      </Split>

      {/* ---------- Surgery ---------- */}
      <section className="bg-[#16242c] text-white overflow-hidden">
        {/* Left edge lines up with the page column; the right runs to the
            screen edge so the instrument bleeds off it */}
        <div className="px-5 md:pr-0 md:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))] py-14 md:py-20 grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <Rise className="max-w-xl">
            <h2 className={H2}>When you need surgery</h2>
            <p className="mt-5 md:mt-6 text-white/80 text-[1.0625rem] md:text-lg leading-relaxed">
              Our surgeons use laparoscopic instruments and the da Vinci
              robotic system to operate through small incisions. That usually
              means less scarring, less pain and a faster recovery.
            </p>
            <Button href="/misclone" tone="light" className="mt-8 w-full sm:w-auto">Minimally invasive surgery</Button>
          </Rise>
          {/* Transparent cutout, anchored right so it runs off the screen edge */}
          <Rise delay={120} className="-mr-5 md:mr-0">
            <img
              src="/davinci/vessel-sealer-cutout.png"
              alt="A da Vinci robotic surgical instrument"
              loading="lazy"
              className="w-full object-contain object-right [filter:drop-shadow(0_25px_35px_rgba(0,0,0,0.35))]"
            />
          </Rise>
        </div>
      </section>

      {/* ---------- Weight management ---------- */}
      <section>
        <div className={`${WRAP} py-14 md:py-24 grid md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-8 md:gap-16 items-start`}>
          <Rise as="figure" className="max-w-[16rem] md:max-w-none">
            <a href="/aboutclone#dorsey" className="group block">
              <div className="aspect-[4/5] overflow-hidden bg-surface-container">
                <img
                  src="/providers/dorsey.jpg"
                  alt="Portrait of Katherine Dorsey, APRN"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3">
                <p className="font-headline text-lg leading-snug"><span className="link-draw">Katherine Dorsey, APRN</span></p>
                <p className="text-sm text-on-surface-variant">Leads the wellness and weight-loss program</p>
              </figcaption>
            </a>
          </Rise>
          <Rise delay={100}>
            <h2 className={H2}>Weight management, inside your gynecology practice</h2>
            <div className={`mt-5 md:mt-6 max-w-2xl space-y-4 ${LEDE}`}>
              <p>
                Our wellness and weight-loss program is medically supervised
                and led by Katherine Dorsey. Your plan is built around your
                body, your history and your goals, by people who already know
                your gynecologic care.
              </p>
              <p>
                Our physicians prescribe GLP-1 medications when they are
                appropriate for you.
              </p>
            </div>
            <ArrowLink href="#faq" className="mt-4">Common questions, including GLP-1s</ArrowLink>
          </Rise>
        </div>
      </section>

      <AppShowcase
        title="The Wellness app"
        lede="Our Wellness app is free. It goes with the weight-loss program, the way the Prenatal Guide goes with a pregnancy."
        shots={APP_SHOTS}
        features={APP_FEATURES}
        action={{ label: 'Open the Wellness app', href: 'https://wellness.beachesobgyn.com' }}
      />

      <FAQSection
        heading="Gynecology questions we hear most"
        intro="General guidance on gynecologic care at our practice. It does not replace advice from your own physician. If something concerns you, call us."
        items={GYN_FAQS}
      />

      <Closing title="Book a visit at either office." />
    </PracticePage>
  )
}
