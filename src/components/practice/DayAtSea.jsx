// "A day at the ocean": the practice's care across a woman's life, told as
// one day on the water. Scrolling moves the sun across the sky and changes
// how the water behaves. The paintings in public/day/ are supplied artwork;
// this file only layers and moves them.
//
// The scene is pinned under the header on phones and beside the text on
// small desktop windows. On a wide desktop window the painting runs the full
// width of the page and the text for the current stage sits over the sky on
// its left, clear of the sun (centre) and the waves (bottom).
// Nothing here is fixed to the bottom-right corner, which belongs to the
// Klara "Message us" button.

import { useEffect, useRef, useState } from 'react'
import { Rise, ArrowLink } from './kit'
import { WRAP, H2, LEDE } from './tokens'

const STAGES = [
  {
    key: 'dawn', time: 'Dawn', label: 'First visits', chip: 'First visits',
    text: 'A first visit for teens is mostly conversation: periods, development and her questions, at her pace.',
    href: '/gynclone', cta: 'Adolescent gynecology',
  },
  {
    key: 'morning', time: 'Morning', label: 'Everyday care', chip: 'Everyday care',
    text: 'Annual well-woman visits with Pap smears and pelvic exams, contraception, and help with abnormal bleeding or pelvic pain, at both offices.',
    href: '/gynclone', cta: 'Gynecology',
  },
  {
    key: 'midday', time: 'Midday', label: 'Pregnancy and birth', chip: 'Pregnancy', tag: 'If and when',
    text: 'Not every woman takes this path. If you do, prenatal visits happen in our office and we deliver at Baptist Medical Center Beaches, with a doctor you have already met.',
    href: '/obclone', cta: 'Obstetrics',
  },
  {
    key: 'afternoon', time: 'Afternoon', label: 'Perimenopause', chip: 'Perimenopause',
    text: 'The years before menopause can be unpredictable: cycles change, and sleep and mood can change with them. We evaluate first, and treat what is affecting you.',
    href: '/hrtclone', cta: 'Hormone health',
  },
  {
    key: 'golden', time: 'Golden hour', label: 'Menopause and beyond', chip: 'Menopause and beyond',
    text: 'After your periods stop, we keep looking after sleep, bone health and daily comfort, with hormone therapy when it is indicated for you.',
    href: '/hrtclone', cta: 'Menopause care',
  },
]

const HORIZON = 56 // percent of the scene's height

// When the wide layout applies. The same condition is in index.css.
const PANORAMA = '(min-width: 1280px) and (min-height: 700px)'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t) => t * t * (3 - 2 * t)
// Piecewise curve through one value per stage, eased between stages.
function along(values, p) {
  const i = Math.min(values.length - 2, Math.floor(p))
  return values[i] + (values[i + 1] - values[i]) * ease(clamp(p - i))
}

// Where the sun sits at each stage: centre height (percent of scene height),
// width (percent of scene width) and how gold it is. Jacksonville Beach faces
// east over the Atlantic: the sun comes up out of the water, climbs, and by
// afternoon has passed overhead and is behind you, so it leaves the top of
// the picture and golden hour is lit from behind with no sun over the sea.
const SUN_Y = [55, 31, 12, -22, -30]
const SUN_W = [24, 17, 13, 13, 13]
const SUN_GOLD = [0.45, 0.1, 0, 0, 0]

// Page color behind each stage, taken from that stage's painting.
const TINTS = [[246, 235, 229], [229, 239, 242], [221, 235, 244], [225, 235, 237], [249, 231, 217]]

// p follows the scroll exactly and moves the sun and the page color.
// s is the stage the paintings are showing. It always travels on to a whole
// stage, so the scene never rests half way between two paintings.
function paint(layers, p, s) {
  STAGES.forEach((_, i) => {
    // Sky and sea are opaque, so each one simply fades in over the last.
    const over = i === 0 ? 1 : ease(clamp(s - (i - 1)))
    if (layers.sky[i]) layers.sky[i].style.opacity = over
    if (layers.sea[i]) layers.sea[i].style.opacity = over
    // Wave strips have different outlines, so they never overlap: the old
    // one sinks out of the picture before the next one rises into it.
    const away = clamp(Math.abs(s - i) * 2)
    if (layers.wave[i]) {
      layers.wave[i].style.opacity = 1 - ease(away)
      layers.wave[i].style.transform = `translate3d(0, ${(away * 30).toFixed(2)}%, 0)`
    }
  })
  if (layers.sun) {
    layers.sun.style.top = `${along(SUN_Y, p)}%`
    layers.sun.style.setProperty('--sun-w', along(SUN_W, p).toFixed(3))
  }
  if (layers.gold) layers.gold.style.opacity = along(SUN_GOLD, p)
  if (layers.band) {
    const rgb = [0, 1, 2].map((c) => Math.round(along(TINTS.map((t) => t[c]), p)))
    layers.band.style.setProperty('--day-tint', `rgb(${rgb.join(' ')})`)
  }
}

// The stretch of page over which the painting stays pinned (wide layout):
// where it starts, how long it is, and how far through it the page is (0 to 1).
function pinned(track, pin) {
  if (!track || !pin) return { start: 0, range: 0, t: 0 }
  const top = parseFloat(getComputedStyle(pin).top) || 0
  const r = track.getBoundingClientRect()
  const bottom = parseFloat(getComputedStyle(track).paddingBottom) || 0
  const range = r.height - bottom - pin.offsetHeight
  return {
    start: window.scrollY + r.top - top,
    range,
    t: range > 0 ? clamp((top - r.top) / range) : 0,
  }
}

export default function DayAtSea() {
  const sceneRef = useRef(null)
  const trackRef = useRef(null)
  const navRef = useRef(null)
  const blocks = useRef([])
  const layers = useRef({ sky: [], sea: [], wave: [], sun: null, gold: null, band: null })
  const [active, setActive] = useState(0)
  // Which descriptions are open on phones, where they start folded away
  const [open, setOpen] = useState({})

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desk = window.matchMedia('(min-width: 1024px)')
    const pano = window.matchMedia(PANORAMA)
    let shown = 0
    let target = 0
    let stage = 0
    let last = 0
    let frame = 0

    function measure() {
      if (pano.matches) {
        // The painting is pinned and the text does not move, so progress is
        // how far the page has scrolled through the pinned stretch. Each
        // stage gets an equal share of it, and sits at the middle of its share.
        const t = pinned(trackRef.current, sceneRef.current).t
        const p = clamp(t * STAGES.length - 0.5, 0, STAGES.length - 1)
        target = still ? Math.round(p) : p
        setActive(Math.round(p))
        return
      }
      const vh = window.innerHeight
      // The line the text is read on: halfway down the space the text has.
      const line = desk.matches
        ? vh * 0.55
        : ((sceneRef.current?.getBoundingClientRect().bottom ?? vh * 0.45) + vh) / 2
      const mids = blocks.current.map((el) => {
        const r = el.getBoundingClientRect()
        return r.top + r.height / 2
      })
      let p = 0
      // Blocks rise past the line as the page scrolls, so p goes from 0 to 4
      if (line <= mids[0]) p = 0
      else if (line >= mids[mids.length - 1]) p = mids.length - 1
      else {
        for (let i = 0; i < mids.length - 1; i++) {
          if (line >= mids[i] && line <= mids[i + 1]) {
            p = i + (line - mids[i]) / (mids[i + 1] - mids[i])
            break
          }
        }
      }
      target = still ? Math.round(p) : p
      setActive(Math.round(p))
    }

    function tick(now) {
      frame = 0
      const goal = Math.round(target)
      if (still) {
        shown = target
        stage = goal
      } else {
        const dt = Math.min(64, last ? now - last : 16)
        shown += (target - shown) * (1 - Math.exp(-dt / 260))
        // The paintings change at a steady, limited pace however fast the
        // page is scrolled: about a second per stage, a little quicker when
        // several stages are skipped at once so the scene never lags far behind.
        const gap = goal - stage
        const step = (dt / 1000) * Math.max(1, Math.abs(gap))
        stage += Math.max(-step, Math.min(step, gap))
        if (Math.abs(target - shown) < 0.002) shown = target
        if (Math.abs(goal - stage) < 0.004) stage = goal
      }
      last = now
      paint(layers.current, shown, stage)
      if (shown !== target || stage !== goal) frame = requestAnimationFrame(tick)
      else last = 0
    }

    function onScroll() {
      measure()
      if (!frame) frame = requestAnimationFrame(tick)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  // Keep the current stage's button in view inside the swipeable row
  useEffect(() => {
    const row = navRef.current
    const chip = row?.children[active]
    if (!chip || row.scrollWidth <= row.clientWidth) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' })
  }, [active])

  function jump(e, i) {
    const el = blocks.current[i]
    if (!el) return
    e.preventDefault()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = still ? 'auto' : 'smooth'
    if (window.matchMedia(PANORAMA).matches) {
      const { start, range } = pinned(trackRef.current, sceneRef.current)
      window.scrollTo({ top: start + (range * (i + 0.5)) / STAGES.length, behavior })
      return
    }
    el.scrollIntoView({ behavior, block: 'start' })
  }

  const L = layers.current

  return (
    <section id="services" className="scroll-mt-28">
      <div className={`${WRAP} pt-14 md:pt-24`}>
        <Rise className="max-w-3xl">
          <h2 className={H2}>One practice, from your first visit through menopause.</h2>
          <p className={`${LEDE} mt-5`}>
            Think of it as a day at the ocean. The light changes and so does the water, and the same group of
            doctors is with you from sunrise to golden hour. You never have to start over somewhere new.
          </p>
        </Rise>

        <p className="lg:hidden mt-8 font-label text-xs uppercase tracking-[0.14em] text-on-surface-variant">Where are you now?</p>
      </div>

      {/* Block layout on phones (a pinned item inside a one-column grid would
          only pin within its own row); two columns on desktop; on a wide
          desktop window the text is laid over the painting (index.css). */}
      <div
        ref={(el) => { L.band = el }}
        className="day-band mt-1 lg:mt-12 lg:pt-12"
        style={{ '--day-tint': `rgb(${TINTS[0].join(' ')})`, '--day-horizon': `${HORIZON}%` }}
      >
      <div ref={trackRef} className={`day-track ${WRAP} lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] lg:gap-x-16 xl:gap-x-24`}>
        {/* Stage buttons and painting stay pinned together, so it is always
            clear which stage is showing and how to get to the others */}
        <div ref={sceneRef} className="day-pin sticky top-20 md:top-24 lg:top-28 z-10 lg:order-2 lg:self-start -mx-5 md:mx-0">
        <nav aria-label="Stages of care" className="day-nav px-5 md:px-0 py-2.5 lg:pb-4">
          <p className="hidden lg:block mb-3 font-label text-xs uppercase tracking-[0.14em] text-on-surface-variant">Where are you now?</p>
          <ul ref={navRef} className="day-chips strip relative flex lg:flex-wrap gap-2 overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0">
            {STAGES.map((s, i) => (
              <li key={s.key} className="shrink-0">
                <a
                  href={`#${s.key}`}
                  onClick={(e) => jump(e, i)}
                  aria-current={active === i ? 'step' : undefined}
                  className={`inline-flex items-center min-h-11 px-4 rounded-full border text-[0.95rem] whitespace-nowrap transition-colors duration-300 ${
                    active === i
                      ? 'bg-primary border-primary text-on-primary'
                      : 'bg-white/70 border-outline-variant text-on-surface hover:border-primary hover:text-primary'
                  }`}
                >
                  {s.chip}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div
          className="day-scene relative h-[calc(var(--day-pin)-4.25rem)] lg:h-[min(36rem,calc(100vh-17rem))] overflow-hidden bg-[#cfe0df]"
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 top-0" style={{ height: `${HORIZON}%` }}>
            {STAGES.map((s, i) => (
              <img
                key={s.key}
                ref={(el) => { L.sky[i] = el }}
                src={`/day/sky-${s.key}.webp`}
                alt=""
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-bottom"
                style={{ opacity: i === 0 ? 1 : 0 }}
              />
            ))}
          </div>

          {/* The sun sits between sky and sea, so it comes up from behind the water */}
          <div
            ref={(el) => { L.sun = el }}
            className="day-sun absolute left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2"
            style={{ top: `${SUN_Y[0]}%`, '--sun-w': SUN_W[0] }}
          >
            <img src="/day/sun-pale.webp" alt="" className="absolute inset-0 w-full h-full" />
            <img
              ref={(el) => { L.gold = el }}
              src="/day/sun-gold.webp"
              alt=""
              className="absolute inset-0 w-full h-full"
              style={{ opacity: SUN_GOLD[0] }}
            />
          </div>

          <div className="absolute inset-x-0 bottom-0" style={{ height: `${100 - HORIZON}%` }}>
            {STAGES.map((s, i) => (
              <img
                key={s.key}
                ref={(el) => { L.sea[i] = el }}
                src={`/day/sea-${s.key}.webp`}
                alt=""
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-top"
                style={{ opacity: i === 0 ? 1 : 0 }}
              />
            ))}
          </div>

          {STAGES.map((s, i) => (
            <div
              key={s.key}
              ref={(el) => { L.wave[i] = el }}
              className="day-wave-strip absolute -inset-x-[9%] -bottom-[3%]"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <img src={`/day/wave-${s.key}.webp`} alt="" decoding="async" className={`day-wave day-wave-${s.key} block w-full`} />
            </div>
          ))}
        </div>
        </div>

        <ol className="day-list lg:order-1">
          {STAGES.map((s, i) => (
            <li
              key={s.key}
              id={s.key}
              ref={(el) => { blocks.current[i] = el }}
              data-on={active === i}
              className="day-copy flex flex-col justify-start lg:justify-center pt-5 pb-6 lg:py-0 min-h-[17rem] lg:min-h-[70vh] scroll-mt-[calc(5rem+var(--day-pin))] md:scroll-mt-[calc(6rem+var(--day-pin))] lg:scroll-mt-[20vh]"
            >
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-label text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                <span>{s.time}</span>
                {s.tag && (
                  <span className="px-2.5 py-1 rounded-full border border-[#bb9b72] text-[#7d6238] normal-case tracking-normal text-[0.8rem]">
                    {s.tag}
                  </span>
                )}
              </p>
              {/* On phones the painting takes most of the screen, so the
                  description stays folded until the title is tapped */}
              <h3 className="mt-1 lg:mt-3 font-headline text-[1.75rem] md:text-[2.25rem] leading-[1.15]">
                <button
                  type="button"
                  aria-expanded={!!open[s.key]}
                  aria-controls={`${s.key}-text`}
                  onClick={() => setOpen((o) => ({ ...o, [s.key]: !o[s.key] }))}
                  className="flex w-full items-center justify-between gap-4 min-h-11 text-left lg:cursor-text lg:select-text"
                >
                  <span>{s.label}</span>
                  <span
                    aria-hidden="true"
                    className={`lg:hidden shrink-0 grid place-items-center size-9 rounded-full border border-outline-variant bg-white/60 text-primary text-xl font-body leading-none transition-transform duration-300 ${open[s.key] ? 'rotate-45' : ''}`}
                  >
                    +
                  </span>
                </button>
              </h3>
              <div
                id={`${s.key}-text`}
                className={`grid transition-[grid-template-rows] duration-500 ease-out lg:grid-rows-[1fr] ${open[s.key] ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="overflow-hidden">
                  <p className={`day-lede ${LEDE} pt-2 lg:pt-4 max-w-xl`}>{s.text}</p>
                </div>
              </div>
              <p className="mt-1 lg:mt-5">
                <ArrowLink href={s.href}>{s.cta}</ArrowLink>
              </p>
            </li>
          ))}
        </ol>
      </div>
      </div>

      {/* Surgery is not tied to a time of day, so it sits outside the five stages */}
      <div className="relative z-20 overflow-hidden bg-surface border-t border-outline-variant/50">
        <div className={`${WRAP} pt-12 md:py-20`}>
          <Rise className="md:max-w-[52%]">
            <p className="font-label text-xs uppercase tracking-[0.14em] text-on-surface-variant">At any point in the day</p>
            <h3 className="mt-3 font-headline text-[1.75rem] md:text-[2.25rem] leading-[1.15]">Surgery, if you need it</h3>
            <p className={`${LEDE} mt-4 max-w-xl`}>
              Laparoscopic and da Vinci robotic surgery through small incisions, done by the same doctors you see in
              the office. Many patients go home the same day.
            </p>
            <p className="mt-5">
              <ArrowLink href="/misclone">Minimally invasive surgery</ArrowLink>
            </p>
          </Rise>
        </div>
        {/* Cut-out instrument: its shaft runs off the right edge of the page */}
        <img
          src="/davinci/vessel-sealer-cutout.webp"
          alt="da Vinci robotic surgical instrument"
          loading="lazy"
          className="block ml-auto mt-4 mb-8 w-[88%] md:m-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:h-[90%] md:w-auto md:max-w-[45vw] object-contain object-right"
        />
      </div>
    </section>
  )
}
