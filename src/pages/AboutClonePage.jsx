// About page for the practice site: provider profiles with the real
// portraits. The long-form bios are the practice's own text, reproduced
// verbatim; only the short summaries above them are edited here.

import { useState, useEffect } from 'react'
import { PracticePage, PageHero, HeroActions, Closing, Rise, ArrowLink } from '../components/practice/kit'
import { WRAP, H2 } from '../components/practice/tokens'


const PHYSICIAN_BIOS = [
  {
    name: 'Leandro Rodriguez', credentials: 'MD, FACOG', photo: '/providers/rodriguez.jpg',
    training: 'Born in Puerto Rico. University of Puerto Rico School of Medicine, magna cum laude, Alpha Omega Alpha; residency at the University of Miami, serving as administrative chief resident.',
    interests: 'Gynecologic ultrasound, minimally invasive treatment of heavy menstrual bleeding, and da Vinci robotic surgery. Bilingual in English and Spanish.',
    personal: 'Cyclist and golfer.',
    fullBio: `Dr. Leandro Rodriguez was born in Mayaguez, Puerto Rico. He went to medical school at the University of Puerto Rico (San Juan, PR), where he graduated Magna Cum Laude and was a member of Alpha Omega Alpha, the medical honor society that honors the top 10% of medical students. He completed residency at the University of Miami (Miami, FL), during which he was elected Administrative Chief Resident, received multiple recognitions, and authored various articles in peer-reviewed journals. Dr. Rodriguez has been a private practice Gynecologist in Jacksonville Beach since 2005. He served as the Chairman for the Department of Women and Children Services at Baptist Beaches Medical Center and is a past Chief of the Medical Staff. His clinical interests include gynecologic ultrasound, minimally invasive treatment of heavy menstrual periods, advanced laparoscopy, da Vinci robotic surgery, and in-office surgeries like endometrial ablation and hysteroscopy. He is a Fellow of the American College of Obstetricians and Gynecologists (FACOG) and is bilingual in English and Spanish. Dr. Rodriguez is married and has two children. His hobbies include cycling, golf, and spending time with his wife, kids, family and friends.`,
  },
  {
    name: 'Rebekah Richmond', credentials: 'MD, FACOG', photo: '/providers/richmond.jpg',
    training: 'Jacksonville native. University of Florida (neuroscience); University of South Florida College of Medicine; residency at UF Health Jacksonville.',
    interests: 'Hormone replacement, contraceptive management, infertility, and da Vinci robotic surgery. Past Chair, Department of Women and Children Services at Baptist Beaches Medical Center.',
    personal: 'Enjoys fishing, skiing, and Gator football.',
    fullBio: `Dr. Rebekah Richmond is a native of Jacksonville. She majored in Neuroscience at the University of Florida and went on to obtain her medical degree at the University of South Florida. Dr. Richmond returned home to complete her training in Obstetrics and Gynecology at the University of Florida (Jacksonville, FL). During residency she developed a passion for minimally invasive surgery and has continued to advance this skill with the addition of the daVinci robot to her surgical practice. Dr. Richmond's clinical expertise includes hormone replacement, contraceptive management, sexual dysfunction, and infertility. Dr. Richmond previously served as the Chairman for the Department of Women and Children Services at Baptist Beaches Medical Center. She spent the first nine years of her career in an academic institution. She was able to remain abreast of the latest practice guidelines as well as help educate residents while building a well-respected practice of her own here in Jacksonville Beach. While completing her training, Dr. Richmond met her husband, Dr. Erez Sternberg, and now calls Ponte Vedra Beach home. She is surrounded by testosterone with her two sons, Rex and Leo, and two male cats. During her free time, she enjoys fishing, skiing, and watching Gator football.`,
  },
  {
    name: 'Laura Peter', credentials: 'DO, FACOG', photo: '/providers/peter.jpg',
    training: 'University of Florida; Nova Southeastern University College of Osteopathic Medicine; training at Summa Health Akron City.',
    interests: 'Osteopathic physician practicing obstetrics and gynecology. Current Chair, Department of Women and Children Services at Baptist Beaches Medical Center. Member, ACOG.',
    personal: 'Jacksonville Beach resident who loves cooking and traveling.',
    fullBio: `Dr. Laura Peter was born in Pittsburgh, Pennsylvania, and was raised in Richmond, Virginia. She now calls Jacksonville Beach home again after moving from Akron, Ohio. A member of the American College of Obstetrics and Gynecology, Dr. Peter graduated with a Bachelors from the University of Florida (Gainesville, FL), received her medical degree from Nova Southeastern University College of Osteopathic Medicine (Fort Lauderdale, FL) and completed her training at Summa Health Akron City (Akron, OH). She currently serves as Chair of the Department of Women and Children Services at Baptist Beaches Medical Center. Dr. Peter is married and lives in Jacksonville Beach, Florida, where she and her husband have family that live nearby. Her personal interests include cooking, traveling, and spending time with family and friends.`,
  },
  {
    name: 'Kimberly Manek', credentials: 'MD, FACOG', photo: '/providers/manek.jpg',
    training: 'University of Miami, magna cum laude; Florida State University College of Medicine; chief resident at Sacred Heart Hospital, Pensacola.',
    interests: 'Obstetric and gynecologic care for patients at every stage of life.',
    personal: 'Has volunteered on medical service trips to India and the Philippines.',
    fullBio: `Born and raised in Daytona Beach, Dr. Kimberly Manek received her Bachelor of Science at the University of Miami where she received Magna Cum Laude honors before attending medical school at Florida State University. Most recently, the FSU alum completed her four-year residency with Sacred Heart Hospital in Pensacola, Florida, where she was the Chief Resident throughout her final academic year and named an Outstanding Resident in Gynecologic Oncology. Dr. Manek builds lasting relationships with her patients, caring for them through every stage of life. She also takes pleasure in guiding women through pregnancy and "having the privilege to be a part of a family's special moments." Dr. Manek has also conducted medical volunteer work throughout India and the Philippines, providing physicals and access to medications for both adult and pediatric residents.`,
  },
  {
    name: 'Anita Patel', credentials: 'MD, FACOG', photo: '/providers/patel.jpg',
    training: 'Jacksonville native. University of Florida (microbiology); University of Central Florida College of Medicine; residency at Stony Brook University Hospital, where she earned the Golden Scalpel award for surgical excellence.',
    interests: 'Obstetrics, minimally invasive surgery, abnormal uterine bleeding, pelvic pain, and menopause care.',
    personal: 'Active in international medical mission work.',
    fullBio: `A native of Jacksonville, Dr. Anita Patel attended Stanton College Prep before earning her bachelor's degree in microbiology and cell science from the University of Florida (GO GATORS!). While completing her medical education on scholarship at the University of Central Florida College of Medicine, she discovered an interest in women's health advocacy and published research regarding the gynecologic care of adolescents with developmental disabilities. During her residency at Stonybrook University Hospital in Long Island, New York, Dr. Patel earned several teaching awards, served on departmental quality improvement committees, and received the "Golden Scalpel" award, given to the chief resident who best demonstrates excellence in surgical technique and operative patient care. Dr. Patel also participates in medical mission work with Global Health Ministries, providing surgical gynecologic care for women in underserved and resource-poor communities around the world. A Junior Fellow of the American College of Obstetricians and Gynecologists (ACOG) she practices full range obstetrics and gynecology and has a special interest in minimally invasive surgery including single-site laparoscopy and da Vinci robotic surgery, abnormal uterine bleeding, pelvic pain, and menopause care. Dr. Patel is married to a fellow Jacksonville native and enjoys backpacking, yoga/meditation, gardening, cooking, and strolling the beach with her two rescue dogs.`,
  },
  {
    name: 'Rakiya Miller', credentials: 'MD, FACOG', photo: '/providers/miller.jpg',
    training: 'Wofford College, cum laude; University of South Carolina School of Medicine; OBGYN residency at UF Health Jacksonville.',
    interests: 'Minimally invasive gynecology. Recipient of the AAGL Excellence in Minimally Invasive Gynecology Award and Outstanding Resident in Gynecologic Oncology.',
    personal: 'Mother of four who enjoys singing, restaurants, and the beach.',
    fullBio: `Born and raised in Lancaster, South Carolina, Dr. Rakiya Miller graduated cum laude from Wofford College before receiving her medical degree from the University of South Carolina in Greenville. She completed her OBGYN residency at the University of Florida in Jacksonville where she served as Administrative Chief Resident during her final academic year and received numerous accolades including Outstanding Resident in Gynecologic Oncology, Outstanding Resident Teacher Award, and the AAGL Excellence in Minimally Invasive Gynecology Award. A member of the American College of Obstetricians and Gynecologists (ACOG), Dr. Miller is especially passionate about empowering women to take control of their health and gain knowledge about their bodies and the changes that occur as they age, in addition to working to ensure that all women, including those in minority populations, receive quality care. Dr. Miller is married and has four children. In her free time, she enjoys singing, shopping with her stepdaughters, trying new restaurants, cheering on the Texas Longhorns, watching her children play sports, and spending time at the beach.`,
  },
  {
    name: 'Joana Fischer', credentials: 'MD', photo: '/providers/fischer.jpg',
    training: 'University of Alabama; UAB School of Medicine; OBGYN residency at UF Health Jacksonville. Member, ACOG.',
    interests: 'Educating women on menstrual health, contraception, and family planning. Bilingual in English and Spanish.',
    personal: 'Enjoys indoor gardening and time at Jacksonville Beach.',
    fullBio: `A native of Huntsville, Alabama, Dr. Fischer received her undergraduate degree (double major in Biology and Spanish) at the University of Alabama in Tuscaloosa and her medical degree at UAB. Bilingual in both English and Spanish, she completed her OBGYN residency at the University of Florida in Jacksonville and spent two months in Cameroon, Africa, assisting labor & delivery in a rural community hospital and one month in the Dominican Republic providing family medicine services. A member of the American College of Obstetricians and Gynecologists (ACOG), Dr. Fischer is especially passionate about educating women on the complexities of female health and empowering them to make informed decisions regarding menstrual cycles, contraception, and family planning. Dr. Fischer is married and enjoys indoor gardening, trying new restaurants, cruising around Jacksonville Beach with her husband, and spending time with her two dogs at the local parks.`,
  },
  {
    name: 'John Bordelon', credentials: 'MD, FACOG', photo: '/providers/bordelon.jpg',
    badge: 'Founding physician. Retired August 2026.',
    training: 'LSU School of Medicine; residency at LSU Medical Center. In private gynecologic practice in Jacksonville since 1991.',
    interests: 'Endometrial ablation, laparoscopy, hysteroscopy, and da Vinci robotic surgery.',
    personal: 'Gardener, cyclist, and admirer of antique automobiles.',
    fullBio: 'Dr. Bordelon trained at Louisiana State University and has practiced gynecology in Jacksonville since 1991. His clinical interests encompass endometrial ablation, tubal occlusion, advanced laparoscopy, hysteroscopy, da Vinci robotic surgery, and adolescent gynecology. Outside of medicine, he enjoys gardening, biking, beachcombing, antique automobiles, and cruising the beaches with the top down.',
  },
]

const APRN_BIOS = [
  {
    name: 'Malinda Moussa', credentials: 'APRN', photo: '/providers/moussa.jpg',
    training: 'University of Tennessee, Knoxville; Master of Science in Nursing from Vanderbilt University, summa cum laude.',
    interests: 'More than 19 years as a women’s health nurse practitioner at the Beaches; with the practice since 2000.',
    personal: 'Family time, college football, and travel.',
  },
  {
    name: 'Gabrielle Ahrens', credentials: 'APRN', photo: '/providers/ahrens.jpg',
    training: 'Salisbury University, BSN cum laude; University of South Alabama, MSN magna cum laude, specializing in women’s health.',
    interests: 'Labor, delivery, and postpartum care. DAISY Award recipient, 2024. Member, NPWH.',
    personal: 'Has served on medical missions in Guatemala.',
  },
  {
    name: 'Katherine Dorsey', credentials: 'APRN', photo: '/providers/dorsey.jpg',
    training: 'Florida Atlantic University, cum laude; Master of Science in Nursing from Jacksonville University.',
    interests: 'Over 15 years in healthcare, formerly Director of the Maternal Newborn Service Line at Baptist Health. Focused on patient education, postpartum support, and breastfeeding. Leads the wellness and weight-loss program.',
    personal: 'Happiest outdoors with her family.',
  },
]

const slugOf = name => name.split(' ').pop().toLowerCase()

function BioRow({ bio }) {
  const [open, setOpen] = useState(false)
  // Anchor id = last name lowercased; the Our Team nav submenu links here.
  // scroll-mt clears the sticky header on fragment navigation.
  return (
    <Rise as="article" id={slugOf(bio.name)} className="relative scroll-mt-28 pt-8 pb-10 md:pt-12 md:pb-14 grid md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-6 md:gap-16">
      <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
      <div className="max-w-[15rem] md:max-w-[19rem] aspect-[4/5] overflow-hidden bg-surface-container">
        <img src={bio.photo} alt={`Portrait of ${bio.name}`} loading="lazy" className="w-full h-full object-cover" />
      </div>
      <div className="max-w-2xl">
        <h3 className="font-headline text-[1.7rem] md:text-4xl leading-tight">
          {bio.name}<span className="text-on-surface-variant text-xl md:text-2xl">, {bio.credentials}</span>
        </h3>
        {bio.badge && <p className="mt-2 text-secondary">{bio.badge}</p>}
        <dl className="mt-5 space-y-4">
          {[['Training', bio.training], ['Clinical interests', bio.interests], ['Outside the office', bio.personal]].map(([label, value]) => value && (
            <div key={label} className="sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="text-sm text-on-surface-variant sm:pt-0.5">{label}</dt>
              <dd className="mt-0.5 sm:mt-0 leading-relaxed">{value}</dd>
            </div>
          ))}
        </dl>

        {bio.fullBio && (
          <>
            <div
              className="grid transition-[grid-template-rows] duration-500 ease-in-out"
              style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="mt-6 pt-6 border-t border-outline-variant/60 text-on-surface-variant leading-relaxed">
                  {bio.fullBio}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(o => !o)}
              aria-expanded={open}
              className="mt-3 inline-flex items-center gap-2 py-2.5 font-medium text-primary"
            >
              <span className="link-draw">{open ? 'Show less' : 'Read full bio'}</span>
              <svg
                width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
                className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
            </button>
          </>
        )}
      </div>
    </Rise>
  )
}

export default function AboutClonePage() {
  // This page is client-rendered, so on a fresh cross-route load to
  // /aboutclone#<slug> the browser's native fragment scroll fires before
  // React has rendered the bio rows and finds nothing. Scroll ourselves
  // after mount. (Same-page hash clicks still scroll natively.)
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView()
    })
  }, [])

  const everyone = [...PHYSICIAN_BIOS, ...APRN_BIOS]

  return (
    <PracticePage>
      <PageHero
        title="Physician-owned in Jacksonville Beach since 1997."
        lede="We are an independent obstetrics and gynecology practice. We deliver at Baptist Medical Center Beaches and see patients at two offices. As members of the TopLine MD Alliance, we can connect you with its network of specialists when you need one."
      >
        <HeroActions />
        <ArrowLink href="https://www.toplinemd.com/" className="mt-4">About the TopLine MD Alliance</ArrowLink>
      </PageHero>

      {/* ---------- Jump to a provider ---------- */}
      <nav aria-label="Providers" className="border-b border-outline-variant/50 bg-surface-container-lowest">
        <div className={`${WRAP} py-6 md:py-8`}>
          <div className="strip -mx-5 px-5 md:mx-0 md:px-0 flex md:grid md:grid-cols-11 gap-3 overflow-x-auto md:overflow-visible">
            {everyone.map((bio, i) => (
              <a
                key={bio.name}
                href={`#${slugOf(bio.name)}`}
                className="group hero-in shrink-0 w-[5.5rem] md:w-auto"
                style={{ '--d': `${300 + i * 45}ms` }}
              >
                <div className="aspect-[4/5] overflow-hidden bg-surface-container">
                  <img
                    src={bio.photo}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <p className="mt-2 text-xs leading-tight whitespace-nowrap text-on-surface-variant group-hover:text-primary transition-colors">
                  {bio.credentials === 'APRN' ? `${bio.name.split(' ').pop()}, APRN` : `Dr. ${bio.name.split(' ').pop()}`}
                </p>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section>
        <div className={`${WRAP} pt-14 md:pt-24`}>
          <Rise><h2 className={H2}>Physicians</h2></Rise>
          <div className="mt-8 md:mt-12">
            {PHYSICIAN_BIOS.map(bio => <BioRow key={bio.name} bio={bio} />)}
          </div>
        </div>
      </section>

      <section>
        <div className={`${WRAP} pt-10 md:pt-16 pb-6 md:pb-12`}>
          <Rise><h2 className={H2}>Nurse practitioners</h2></Rise>
          <div className="mt-8 md:mt-12">
            {APRN_BIOS.map(bio => <BioRow key={bio.name} bio={bio} />)}
          </div>
        </div>
      </section>

      <Closing title="Meet us at either office.">
        <p>We see patients in Jacksonville Beach and on RG Skinner Parkway.</p>
      </Closing>
    </PracticePage>
  )
}
