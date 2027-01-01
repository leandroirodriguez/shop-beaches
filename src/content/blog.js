// Blog posts for the practice site, carried over from the TopLine blog
// (toplinemd.com/ob-gyn/beaches-obgyn/blog). The text is the practice's own,
// reproduced as published; slugs match the old URLs so links can redirect.
//
// Adding a post: put its pictures in public/blog/<folder>/ and add an entry
// here, newest first. Nothing else needs to change: the list page, the post
// page, its tab title and its prerendered HTML all come from this array.
//
// body is a list of blocks:
//   { p: 'A paragraph.' }
//   { h: 'A subheading, such as an interview question' }
//   { figure: [{ src, alt }, ...], caption? }   one or two pictures side by side
//   { list: ['An item.', ...] }   a bulleted list; an item can also be
//     { lead: 'Bold start.', text: 'The rest.' }
//   { more: 'Link words', href }   a "Read" link to a related page
//   { close: 'Lead-in…', request?: 'What to write' }   call-or-message line, live links
//   { book?: 'Lead-in…', link: 'link words', after: 'rest.' }   closing line with an appointment link
//
// date is the original publish date (YYYY-MM-DD) or null if not known yet.

export const BLOG_POSTS = [
  {
    slug: 'welcome-nurse-practitioner-katie-dorsey-to-the-beaches-obgyn-family',
    title: 'Welcome Nurse Practitioner Katie Dorsey to the Beaches OBGYN Family',
    category: 'News',
    date: '2026-03-05',
    description:
      'Meet Katie Dorsey, DNP, APRN, FNP-C, the newest nurse practitioner at Beaches OBGYN in Jacksonville Beach, FL.',
    excerpt:
      'We are so excited to welcome Katherine (Katie) Dorsey, DNP, APRN, FNP-C, to the Beaches OBGYN family!',
    cover: { src: '/blog/katie-dorsey/portrait.jpg', alt: 'Katie Dorsey, DNP, APRN, FNP-C, smiling outdoors in a white shirt' },
    provider: { name: 'Katie', href: '/aboutclone#dorsey' },
    body: [
      { p: 'We are so excited to welcome Katherine (Katie) Dorsey, DNP, APRN, FNP-C, to the Beaches OBGYN family!' },
      { p: 'After spending her early years moving coast to coast as part of a Navy family, Katie settled in Fernandina Beach in 1997 and has proudly called Northeast Florida home ever since. She earned her undergraduate degree from Florida Atlantic University, graduating cum laude, and later received her Master of Science in Nursing from Jacksonville University.' },
      { p: 'Katie brings more than 15 years of healthcare experience, including progressive leadership roles within the Baptist Health system, most recently serving as Director of the Maternal Newborn Service Line. Her passion for women’s health was sparked during her own pregnancies and deepened through her work alongside OB/GYN and labor and delivery teams across the region.' },
      { p: 'She is especially passionate about patient education, empowering women to make confident healthcare decisions, and supporting mothers through pregnancy, postpartum, and breastfeeding. Outside of work, Katie enjoys spending time outdoors with her husband, their two children, and their two French bulldogs, exploring the beaches and bike trails of Northeast Florida.' },
      {
        figure: [
          { src: '/blog/katie-dorsey/family-1.jpg', alt: 'Left, Katie holding her newborn in a hospital bed; right, Katie with her husband, daughter and young son in front of a holiday wreath' },
        ],
      },
      { h: 'What inspired you to pursue the field of women’s healthcare, specifically obstetrics and gynecology?' },
      { p: 'My passion for women’s health first ignited during my own pregnancy and early motherhood. That interest deepened during my role in the maternal/newborn service line at Baptist, where I was fortunate to collaborate with L&D teams and OB/GYN providers across the system. These experiences broadened my understanding of the field and fueled my desire to work in OB/GYN. During my NP program, I had the privilege of learning from a UAB professor and a local physician mentor, both deeply committed to caring for women at every stage of life. Seeing the positive impact they had on their patients and their dedication to advancing women’s health inspired me to pursue this career after graduation.' },
      { h: 'What aspects of the practice are you most passionate about and why?' },
      { p: 'It’s hard to choose just one! I love the variety of patients we get to treat within our practice and feel passionate about so many different women’s health topics. My goal as a nurse practitioner is to empower my patients with education and tools so they can confidently make healthcare decisions, so patient education is one of my favorite aspects of my role. Supporting women through early motherhood and breastfeeding is a personal passion for me because of the amazing support I received during my two pregnancies and the challenges of breastfeeding.' },
      { h: 'If you could offer one piece of advice to your female patients, what would it be?' },
      { p: 'Seek out support when you need it, and don’t be afraid to ask questions! Keeping up with preventative care and routine appointments is so important to feeling your best. I encourage everyone, but especially women who tend to get caught up in caring for everyone else, to keep your appointments and talk with your healthcare team about how you’re feeling and what support you need.' },
      {
        figure: [
          { src: '/blog/katie-dorsey/family-2.jpg', alt: 'Left, Katie with her family at church at Christmas; right, Katie receiving her doctoral hood at graduation' },
        ],
      },
      { h: 'Is there a personal situation or scenario that has helped solidify your chosen career path?' },
      { p: 'My mom’s journey through a breast cancer diagnosis and treatment solidified for me that nursing was the career for me. I was completing my undergraduate degree in nursing when she was diagnosed, and I was able to come home and be with her during some of her testing, treatment, and recovery. Experiencing firsthand a family member facing a serious diagnosis completely changed my perspective on the healthcare profession. I was inspired by the nurses and physicians who helped my mom, and I knew without a doubt that I wanted to help others in the same way.' },
      { h: 'What do you love most about Jacksonville and its surrounding beaches?' },
      { p: 'Outside of work, I love to spend time with family and friends. We have a 13-year-old daughter, a 2-year-old son, and two French bulldogs, Daisy and Dolly, who keep my husband and me busy! We try to spend as much time as possible outdoors, enjoying the Florida weather. One of our favorite things to do as a family is ride bikes, exploring Ponte Vedra and the beach communities.' },
      { close: 'For more information or to schedule an appointment with Katie Dorsey, DNP, APRN, FNP-C, contact Beaches OBGYN at', request: 'Request an appointment with Katie.' },
    ],
  },
  {
    slug: 'flu-shot-pregnancy',
    title: 'Flu Season & Pregnancy: Why the Flu Shot Matters for You and Your Baby',
    category: 'Obstetrics',
    date: '2025-09-25',
    description:
      'Why the flu shot is safe in any trimester, how it protects your newborn, and when to get it. From the obstetricians at Beaches OBGYN.',
    excerpt:
      'Is the flu shot really necessary during pregnancy? It’s one of the most important steps you can take to protect both yourself and your baby.',
    cover: { src: '/blog/flu-shot/cover.jpg', alt: 'A woman wrapped in a blue blanket on a sofa, blowing her nose into a tissue' },
    body: [
      { p: 'As the air cools (wait, scratch that — this is Florida, after all) and flu season approaches, many expectant mamas may find themselves wondering, Is the flu shot really necessary during pregnancy? There’s already so much to deal with, from fetal monitoring to the dreaded (but important!) glucose test. Honestly, it all matters, and there’s good reason for these tests and doctor visits, including getting the flu vaccine. In fact, it’s one of the most important steps you can take to protect both yourself and your baby.' },
      { p: 'An average flu season runs from October through May, but those who are pregnant (and in any trimester) should get the flu shot as soon as it is available — ideally before the flu season actually even starts. But if you miss that window, it’s not too late. You can still benefit from the vaccine anytime when the flu is most prevalent. While it’s true that there are many different flu viruses (and yes, they are always changing), each year a new vaccine is made to protect against those specific viruses that are most likely to make people sick during the fall, winter, and spring months.' },
      { p: 'Real talk: It typically takes about two weeks for the flu shot to become fully effective, so the sooner you receive it, the better prepared you will be. And because pregnancy naturally changes your body’s immune system, heart, and lungs (hello, growing baby!), it can make you even more vulnerable to complications and severe illness if you come down with the flu.' },
      { h: 'Why Expectant Mamas Are at Higher Risk' },
      { p: 'The influenza virus (aka the flu) is more than just a pesky runny nose and sore throat. The flu can make you very sick, even more so if you get it during or right after pregnancy. While pregnant, your body works hard to support your growing baby, which typically means that your immune system doesn’t work quite the same way it normally does. This makes it harder to fight off infections, including the flu. Expectant mothers are more likely to experience serious complications from the flu, including:' },
      {
        list: [
          'Breathing difficulties or severe respiratory issues that could lead to pneumonia, which can be serious, or even deadly.',
          'Hospitalization due to high fever (high fevers in the first trimester have also been linked to birth defects and developmental concerns for baby).',
          'Dehydration, which can affect both the mother and baby.',
          'Increased risk of preterm labor (labor before 37 weeks) or low birth weight.',
        ],
      },
      { h: 'The Flu Shot Benefits You and Your Baby' },
      { p: 'The flu vaccine is safe and effective during any trimester of pregnancy — and it does more than just protect you. About two weeks after getting vaccinated, your body produces crucial antibodies that cross over into the placenta and help protect your baby from the flu for the first several months after birth. Because infants under the age of 6 months are too young to receive the flu shot themselves, this is an incredible and easy way to give your little one that early added layer of protection.' },
      { p: 'Studies show that babies born to vaccinated mothers are less likely to get the flu and, if they do, are less likely to develop severe illness. Getting the flu shot is one of the best gifts you can give your baby before they’re even born.' },
      { h: 'Protecting Your Whole Family' },
      { p: 'Along with getting vaccinated yourself, it’s a good idea to encourage your partner, other children, and other close family and friends to get the flu shot, too. This creates a bit of added protection around you and your newborn, lowering the chances of you and baby being exposed to the virus.' },
      { p: 'Pregnancy is often a period of joy, excitement, and preparation. Protecting yourself with the flu shot is a simple, safe, and effective way to safeguard both your health and your baby’s well-being.' },
      { book: 'Ask your Beaches OBGYN provider about the flu vaccine at your next visit or', link: 'make an appointment now', after: '.' },
    ],
  },
  {
    slug: 'managing-perimenopause',
    title: 'What to Expect During Perimenopause (And How to Feel Better)',
    category: 'Gynecology',
    date: '2025-06-12',
    description:
      'What perimenopause is, when it starts, the common symptoms, and what you can do to feel better. From the gynecologists at Beaches OBGYN.',
    excerpt:
      'If menopause is the main event, perimenopause is the chaotic opening act — irregular cycles, unpredictable moods, and the occasional hot flash. Here’s what to expect.',
    cover: { src: '/blog/perimenopause/cover.jpg', alt: 'A smiling woman in a straw hat and sunglasses on the beach, her hair blowing in the wind' },
    body: [
      { p: 'Perimenopause — a popular term that’s lent itself to TikToks, memes, and reels in recent years. But what is it, exactly? When does it occur? What are the symptoms? For starters, it’s real. You’re not imagining it. Simply put, if menopause is the main event (one year without a period), perimenopause is the chaotic opening act — complete with irregular cycles, unpredictable moods, and yes, the occasional hot flash.' },
      { p: 'The bad news? If you have ovaries, you will go through it. The good news? Where symptoms can often be misunderstood, misattributed, or worse (ignored), here at Beaches OBGYN, we believe that knowledge is power — especially when your hormones seem to have a mind of their own. So, let’s talk about what perimenopause is, what to expect, and how to manage those symptoms.' },
      { h: 'What Is Perimenopause, Anyway?' },
      { p: 'The word perimenopause literally means “around menopause,” and it’s the transitional period of time (pun intended) when hormone production changes — specifically a decline in progesterone and estrogen — before your menstrual cycles stop completely. The vagueness of the whole “around” phrasing can feel frustrating, and the timeframe has a wide range. Perimenopause usually starts in your mid-40s, but it can begin as early as the mid-30s or as late as the mid-50s. This transitional time lasts an average of 4 years (but can run as long as 10!). Note that the average age of menopause is 51, which means the average age of perimenopause is 47 — but, of course, every woman is different.' },
      { h: 'Common Symptoms of Perimenopause' },
      { p: 'Every woman experiences it a little differently, but the easiest telltale sign that you’re in perimenopause is having irregular periods. Read: One month your cycle is on time, the next month it ghosts you, and then suddenly you’re dealing with two in one month. Have you gone 60 days without a period? Trust that you’re in it. Not fun. Here are some additional signs of perimenopause:' },
      {
        list: [
          'Other menstrual changes, such as heavier or lighter periods',
          'Hot flashes and night sweats',
          'Mood swings, irritability, or anxiety beyond your usual PMS',
          'Sleep disturbances',
          'Vaginal dryness or discomfort',
          'Decreased libido',
          'Brain fog or memory issues',
        ],
      },
      { p: 'If you’re nodding along to any of this, you’re not alone — and no, you’re not going crazy.' },
      { h: 'What You Can Do About It' },
      { p: 'You don’t have to suffer through perimenopause alone. There are plenty of ways to manage symptoms and feel more like yourself:' },
      {
        list: [
          { lead: 'Talk to your doctor.', text: 'Your provider can help determine what’s going on and offer options like hormone therapy, non-hormonal treatments, low-dose antidepressants, or lifestyle changes to ease your symptoms. We can also order a blood test to check hormone levels, which will provide additional insight.' },
          { lead: 'Prioritize sleep and stress relief.', text: 'Establish a consistent sleep schedule and create a relaxing bedtime routine to improve sleep quality. Meditation, yoga, or deep-breathing exercises can also help with irritability and mood swings.' },
          { lead: 'Stay active.', text: 'Regular movement and strength training can help with mood, weight management, and sleep.' },
          { lead: 'Maintain your support system.', text: 'Fostering social connections and engaging in activities you enjoy can help support your emotional well-being.' },
          { lead: 'Eat to support your hormones.', text: 'Think a balanced diet rich in fruits, vegetables, and whole grains. Limit processed foods and sugar, and consider increasing calcium and vitamin D for optimal bone health (as a decline in estrogen can make bones less dense and more fragile). Stay hydrated and limit alcohol and caffeine, which can disturb sleep and worsen hot flashes.' },
          { lead: 'Try a vaginal lubricant.', text: 'Water-based vaginal lubricants can help relieve vaginal dryness and discomfort during intercourse.' },
        ],
      },
      { more: 'Managing Menopause Symptoms: How We Can Help You Find Relief', href: '/blogclone/managing-menopause-symptoms' },
      { p: 'Perimenopause is a shared experience, even if it feels a little isolating. We’re here to guide you through this transitional phase with compassion and expertise. Whether you need symptom relief, guidance, or just a safe space to talk, we’re here for you.' },
      { link: 'Make an appointment', after: ' with your Beaches OBGYN provider to learn more and discuss treatment options that are right for you.' },
    ],
  },
  {
    slug: 'nurse-practitioner-gabrielle-ahrens',
    title: 'Nurse Practitioner Gabrielle Ahrens on Empowering Women Through Healthcare',
    category: 'News',
    date: '2025-04-24',
    description:
      'Meet Gabrielle Ahrens, ARNP, a women’s health nurse practitioner and DAISY Award recipient at Beaches OBGYN in Jacksonville Beach, FL.',
    excerpt:
      'We are thrilled to welcome Gabrielle Ahrens, ARNP, to the Beaches OBGYN family!',
    cover: { src: '/blog/gabrielle-ahrens/daisy-award.jpg', alt: 'Gabrielle Ahrens in scrubs, holding her DAISY Award certificate beside a flower-decorated display' },
    provider: { name: 'Gabrielle', href: '/aboutclone#ahrens' },
    body: [
      { p: 'We are thrilled to welcome Gabrielle Ahrens, ARNP, to the Beaches OBGYN family!' },
      { p: 'Originally from Westminster, Maryland, Gabrielle now calls Jacksonville home. She earned her Bachelor of Science in Nursing from Salisbury University, graduating Cum Laude, and completed her Master of Science in Nursing at the University of South Alabama, graduating Magna Cum Laude with a specialization in Women’s Health.' },
      { p: 'Gabrielle has clinical experience in labor, delivery, and postpartum care. She has demonstrated a sustained commitment to improving maternal health outcomes through her leadership role in the Postpartum Access & Continuity of Care initiative in partnership with the Florida Perinatal Quality Collaborative at Baptist Beaches Medical Center from 2022 to 2024. This initiative aimed to enhance the continuum of postpartum care by facilitating timely, risk-appropriate coordination of services.' },
      { p: 'A recipient of the DAISY Award (2024) and the DAISY Team Award (2023), Gabrielle is also a member of the National Association of Nurse Practitioners in Women’s Health. She has participated in international medical missions, including work in Guatemala, where she assisted underserved women, children, and families.' },
      { p: 'Gabrielle is deeply committed to advancing evidence-based, patient-centered care for women across the lifespan, with a particular focus on health promotion, education, and empowerment. Outside of work, Gabrielle enjoys days at the beach, traveling, spending time with family and friends, and indulging in Whit’s Frozen Custard with her husband and their golden retriever, Ramses.' },
      {
        figure: [
          { src: '/blog/gabrielle-ahrens/travels.jpg', alt: 'Three photos: Gabrielle and her husband on a boat among fjord cliffs; the two of them holding up their golden retriever, Ramses; Gabrielle crouching beside two kangaroos' },
        ],
      },
      { h: 'What inspired you to pursue the field of women’s healthcare, specifically obstetrics and gynecology?' },
      { p: '“From the beginning of my nursing career, women’s health has been etched on my heart. In my initial role as a labor and delivery nurse, I had the privilege of being a part of some of the most transformative moments in my patients’ lives — experiences that profoundly impacted and inspired me. These moments instilled in me a deep desire to expand my role and become a Women’s Health Nurse Practitioner, which allows me to provide care to women throughout their lifespan. Women are resilient, powerful, and beautifully complex in every season of life.”' },
      { h: 'What aspects of the practice are you most passionate about and why?' },
      { p: '“I am most passionate about the educational aspect of practice because I believe that informed decision-making, grounded in evidence-based care, is key to improving health outcomes. It’s a privilege to walk alongside women, equipping them with the knowledge and confidence to make choices that positively impact their well-being. It’s a privilege to be a part of that process — to empower women with knowledge, walk with them through major life decisions, and witness their confidence and well-being grow as a result. Watching a patient take ownership of her health — whether it’s navigating contraception, pregnancy, or menopause — is one of the most rewarding parts of this work.”' },
      { h: 'If you could offer one piece of advice to your female patients, what would it be?' },
      { p: '“Give yourself grace. Each season of life — whether it’s early adulthood, motherhood, or menopause — comes with its own challenges, beauty, and growth. You’ve never been here before, so try to embrace every version of yourself, even the ones that feel unfamiliar or uncomfortable, because each stage is meaningful and worth honoring.”' },
      { h: 'What do you love most about Jacksonville and its surrounding beaches? Any particular spots you love?' },
      { p: '“One of the best parts about moving to Jacksonville — aside from our amazing church community — has been discovering all the local gems, especially the incredible food and dessert spots. My husband and I keep a running list of restaurant recommendations (we try not to repeat places!), but Angie’s Subs and Whit’s Frozen Custard have become our forever favorites. We love going to sports games, taking bike rides, or grabbing takeout and enjoying a sunset on the beach. Living so close to the beach is something we never want to take for granted — it’s a lifestyle we truly cherish.”' },
      { close: 'For more information or to schedule an appointment with Gabby Ahrens, ARNP, contact Beaches OBGYN at' },
    ],
  },
  {
    slug: 'managing-menopause-symptoms',
    title: 'Managing Menopause Symptoms: How We Can Help You Find Relief',
    category: 'Gynecology',
    date: '2025-03-20',
    description:
      'Relief for menopause and perimenopause symptoms at Beaches OBGYN: traditional hormone therapy, BioTe pellet therapy, and other options.',
    excerpt:
      'Hot flashes, mood swings and sleep issues don’t have to rule your life. Here are the options we offer to relieve the symptoms of menopause and perimenopause.',
    cover: { src: '/blog/menopause/cover.jpg', alt: 'A smiling woman with her arms spread wide on a sunny beach' },
    body: [
      { p: 'Although not necessarily fun, it’s something every woman must come to terms with at some point in her lifetime: The transition — commonly known as menopause — that signals the end of the reproductive years. True menopause occurs when your menstrual period has stopped entirely for 12 months, with 51 being the average age of menopause onset in the U.S.' },
      { p: 'Perimenopause, on the other hand, signals the period (pun not intended) of time before menopause where women may notice changes in their monthly cycles — irregular periods, heavier or lighter flow, change in duration, etc. With these changes may come a slew of other symptoms, including headaches or joint pain, hot flashes, mood swings, sleep issues, and vaginal dryness.' },
      { p: 'These not-so-fun symptoms are typically a result of fluctuating hormone levels, but the good news is this: These symptoms don’t have to rule your life — in fact, they can be managed. Here at Beaches OBGYN, we have a few options that can help relieve the symptoms of menopause and perimenopause: In addition to SSRIs (which can help with mood swings) and birth control pills (which can help stabilize hormone levels), we offer both traditional hormone therapy (HRT) and BioTe pellet hormone replacement therapy (BHRT).' },
      { h: 'Traditional Hormone Replacement Therapy' },
      { p: 'The hormonal changes experienced during perimenopause and menopause are often caused by declining estrogen levels, a vital hormone used in reproduction. The two main types of estrogen HRT are:' },
      {
        list: [
          { lead: 'Systemic estrogen therapy.', text: 'This can come in pill, skin patch, gel, cream, or spray form and contains a higher dose of estrogen that is released into the bloodstream and absorbed into the organs and tissues where it is needed.' },
          { lead: 'Low-dose or local estrogen therapy.', text: 'This can come in cream, tablet, or ring form and has a lower dose of estrogen, used to treat vaginal dryness.' },
        ],
      },
      { p: 'If you have never had a hysterectomy and still have a uterus, you will also likely need progesterone or progestin (similar to progesterone), because estrogen alone when not balanced with progesterone can thicken the uterine lining, increasing the risk of endometrial cancer.' },
      { h: 'BioTe Hormone Replacement Therapy' },
      { p: 'BioTe is a method of bioidentical hormone replacement therapy that uses plant-based pellets, which are molecularly similar to human hormones. The pellet contains a custom-made compound of estrogen, progesterone, and/or testosterone based on the patient’s needs and is inserted via a small incision near the upper buttocks. It dissolves and takes effect within four to six weeks after insertion, providing a consistent release of hormones. Because they are custom-made, some women may benefit from the nonstandard doses found in compounded BHRT.' },
      { more: 'Menopause and hormone health at Beaches OBGYN', href: '/hrtclone' },
      { link: 'Make an appointment', after: ' with your provider to learn more and discuss which option might be right for you.' },
    ],
  },
  {
    slug: 'bonding-with-baby',
    title: 'Bonding With Baby: 5 Easy Ways to Involve Dad in Newborn Life',
    category: 'Obstetrics',
    date: '2025-01-16',
    description:
      'Five easy ways for dads and partners to bond with a newborn, from skin-to-skin contact to babywearing. From the obstetricians at Beaches OBGYN.',
    excerpt:
      'Newborns may seem to do little more than eat, sleep, poop, and cry, but there are many ways dads and partners can nurture that special connection.',
    cover: { src: '/blog/bonding-with-baby/cover.jpg', alt: 'A father cradling his sleeping newborn, wrapped in a light blue blanket, against his chest' },
    body: [
      { p: 'When it comes to fostering a connection with baby, moms typically have it easy. From the womb to labor & delivery, the mom-baby bond is as strong as they come, as Mom becomes instantly immersed in every interaction with that precious bundle of joy. But partners certainly don’t have to be left out — although it may seem like newborns do little more than eat, sleep, poop, and cry, there are actually many ways dads and spouses can nurture that special connection. Here are a few of our top tips for helping to build that baby bond.' },
      { h: 'Connect through skin-to-skin contact.' },
      { p: 'In much the same way that moms do, dads can benefit greatly from skin-to-skin contact with their newborns. Gently cradling your infant against your bare chest is a simple way to regulate their temperature, heart rate, and breathing, while simultaneously releasing those special bonding hormones like oxytocin. Touch can also help baby feel safer and more secure while reducing stress for both of you.' },
      { h: 'Assist with day-to-day baby care.' },
      { p: 'If Mom is exclusively nursing, partners can offer support by bringing baby to Mom for feedings and burping baby. If pumping breastmilk or using formula, dads can help with bottle-feeding, which can be a surprisingly intimate experience. Assisting with everyday tasks such as bathing, dressing, changing diapers, and playing a part in the bedtime routine are all key so baby knows that Dad is also an important figure in their life!' },
      { h: 'Enjoy one-on-one playtime together and talk to baby.' },
      { p: 'Set aside time together just the two of you to bond. Little ones often love the sound of deep voices, so talk away! Tell them about your day, talk about your favorite sports teams, or sing or read aloud to them. Make silly faces at your baby — but don’t be surprised when your infant eventually tries to mimic you and make faces back! Dads can also help with tummy time sessions, which helps baby develop strength and coordination.' },
      { p: 'Bonus points if you set aside this special time in the wee hours of the morning, while Mom gets a little extra sleep. Infants are liable to be in a better mood this time of day, as opposed to during those fussy evening witching hours.' },
      { h: 'Make eye contact with baby as often as you can.' },
      { p: 'Chances are that your baby will always win in a staring contest! Looking into your newborn’s eyes and making consistent eye contact during feedings and one-on-one time can be key in early development. Studies actually show that regular eye contact can help babies develop stronger language skills by the age of 2.' },
      { h: 'Participate in babywearing.' },
      { p: 'Invest in a baby carrier or wearable sling that lets you wear your baby close to your body. Not only does this provide comfort and security for baby, it also allows you to give Mom a much-needed break and engage in everyday activities while keeping them close and fostering that physical bond. Remember that everything is new and exciting for babies, so you can also take them on walks and show them the world!' },
    ],
  },
]

export const postPath = slug => `/blogclone/${slug}`
export const postBySlug = slug => BLOG_POSTS.find(p => p.slug === slug)

// 'March 4, 2026'. Noon, so no time zone can move it to the day before.
export function postDate(date) {
  if (!date) return null
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}
