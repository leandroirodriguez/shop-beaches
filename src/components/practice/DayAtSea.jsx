// "A day at the ocean": the practice's care across a woman's life, told as
// one day on the water. Scrolling moves the sun across the sky and changes
// how the water behaves. The paintings in public/day/ are supplied artwork;
// this file only layers and moves them.
//
// Three layouts (the CSS is in index.css):
// - Phones and tablets: header, "Where are you now?", the stage buttons and
//   the painting fill the screen. The current stage's text sits over the top
//   of the sky, and the sun is kept below it.
// - Wide desktop window: the painting runs the full width of the page and the
//   text sits over the sky on its left, clear of the sun and the waves.
// - Other desktop windows: text on the left, painting pinned on the right.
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

// Which layout applies. The same conditions are in index.css.
const DESKTOP = '(min-width: 1024px)'
const PANORAMA = '(min-width: 1280px) and (min-height: 720px)'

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

// How the sun and the page color look at point p of the day (0 to 4).
// On phones the text runs across the top of the sky, so the sun is given a
// ceiling: `floor.edge` is the highest its top edge may go (percent of the
// scene's height) and `floor.ratio` is the scene's width over its height.
function lookAt(p, floor) {
  const w = along(SUN_W, p)
  let y = along(SUN_Y, p)
  let seen = 1
  if (floor) {
    // The climb from the horizon to midday is squeezed into the sky that is
    // left under the text. After midday the sun cannot leave through the
    // top of the picture, because the text is there, so it fades instead.
    // If the text reaches the horizon the sun stays behind the sea.
    const top = floor.edge + (w / 2) * floor.ratio
    const low = SUN_Y[0]
    const high = SUN_Y[2]
    y = top >= low ? top : top + (clamp((y - high) / (low - high)) * (low - top))
    seen = 1 - ease(clamp((p - 2) / 0.6))
  }
  return [y, w, seen, along(SUN_GOLD, p), ...[0, 1, 2].map((c) => along(TINTS.map((t) => t[c]), p))]
}

function drawLook(layers, [y, w, seen, gold, r, g, b]) {
  if (layers.sun) {
    layers.sun.style.top = `${y.toFixed(3)}%`
    layers.sun.style.opacity = seen
    layers.sun.style.setProperty('--sun-w', w.toFixed(3))
  }
  if (layers.gold) layers.gold.style.opacity = gold
  if (layers.band) layers.band.style.setProperty('--day-tint', `rgb(${Math.round(r)} ${Math.round(g)} ${Math.round(b)})`)
}

function drawWave(el, away) {
  if (!el) return
  el.style.opacity = 1 - ease(away)
  el.style.transform = `translate3d(0, ${(away * 30).toFixed(2)}%, 0)`
}

// Scrolling: p follows the scroll exactly and moves the sun and the page
// color. s is the stage the paintings are showing. It always travels on to a
// whole stage, so the scene never rests half way between two paintings, and
// it passes through every stage on the way.
function paint(layers, p, s, floor) {
  STAGES.forEach((_, i) => {
    // Sky and sea are opaque, so each one simply fades in over the last.
    const over = i === 0 ? 1 : ease(clamp(s - (i - 1)))
    if (layers.sky[i]) layers.sky[i].style.opacity = over
    if (layers.sea[i]) layers.sea[i].style.opacity = over
    // Wave strips have different outlines, so they never overlap: the old
    // one sinks out of the picture before the next one rises into it.
    drawWave(layers.wave[i], clamp(Math.abs(s - i) * 2))
  })
  drawLook(layers, lookAt(p, floor))
}

// A stage picked out of order: painting `from` gives way to painting `to` in
// one change (u goes 0 to 1), skipping the stages between them, and the sun
// and page color go straight from how they looked (`was`) to stage `to`.
function paintDirect(layers, from, to, u, was, floor) {
  const lo = Math.min(from, to)
  const hi = Math.max(from, to)
  // The later painting lies over the earlier one: it fades in when going
  // forward and fades away when going back. The ones between stay hidden.
  const top = to > from ? ease(u) : 1 - ease(u)
  STAGES.forEach((_, i) => {
    const over = i <= lo ? 1 : i === hi ? top : 0
    if (layers.sky[i]) layers.sky[i].style.opacity = over
    if (layers.sea[i]) layers.sea[i].style.opacity = over
    drawWave(layers.wave[i], i === from ? clamp(u * 2) : i === to ? clamp((1 - u) * 2) : 1)
  })
  const now = lookAt(to, floor)
  const k = ease(u)
  drawLook(layers, was.map((v, i) => v + (now[i] - v) * k))
}

// The stretch of page over which the stage stays pinned (phones, tablets and
// the wide layout): where it starts, how long it is, and how far through it
// the page is (0 to 1). `cell` is the pinned block, `track` what it pins within.
function pinned(track, cell) {
  if (!track || !cell) return { start: 0, range: 0, t: 0 }
  const top = parseFloat(getComputedStyle(cell).top) || 0
  const r = track.getBoundingClientRect()
  const range = r.height - cell.offsetHeight
  return {
    start: window.scrollY + r.top - top,
    range,
    t: range > 0 ? clamp((top - r.top) / range) : 0,
  }
}

// Surgery is not tied to a time of day, so it sits outside the five stages.
// It is placed twice and CSS shows one: under the painting, pinned with it,
// where the painting is pinned (so a tall screen is not left empty below the
// painting), and after the stages in the two-column layout.
function Surgery({ className, innerRef }) {
  return (
    <div ref={innerRef} className={`relative z-20 overflow-hidden bg-surface border-t border-outline-variant/50 ${className}`}>
      <div className={`${WRAP} w-full pt-12 md:py-20`}>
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
        className="block ml-auto mt-4 mb-8 w-[88%] md:m-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:h-[90%] md:max-h-[26rem] md:w-auto md:max-w-[45vw] object-contain object-right"
      />
    </div>
  )
}

export default function DayAtSea() {
  const cellRef = useRef(null)
  const trackRef = useRef(null)
  const paintingRef = useRef(null)
  const afterRef = useRef(null)
  // Set by the effect below: starts a direct change to a stage picked out of order
  const direct = useRef(null)
  const navRef = useRef(null)
  const blocks = useRef([])
  const layers = useRef({ sky: [], sea: [], wave: [], sun: null, gold: null, band: null })
  const [active, setActive] = useState(0)
  // Which descriptions are open on phones, where they start folded away
  const [open, setOpen] = useState({})

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desk = window.matchMedia(DESKTOP)
    const pano = window.matchMedia(PANORAMA)
    let shown = 0
    let target = 0
    let stage = 0
    let last = 0
    let frame = 0
    // Phones only: where the sun's ceiling is, and where it is drawn
    let ceiling = null
    let ceilingShown = null
    let ratio = 1
    // A stage picked out of order, while its direct change is playing
    let hop = null
    const floor = () => (ceilingShown === null ? null : { edge: ceilingShown, ratio })

    function measure() {
      if (pano.matches || !desk.matches) {
        // The painting is pinned and the text does not move, so progress is
        // how far the page has scrolled through the pinned stretch. Each
        // stage gets an equal share of it, and sits at the middle of its share.
        const t = pinned(trackRef.current, cellRef.current).t
        const p = clamp(t * STAGES.length - 0.5, 0, STAGES.length - 1)
        target = still ? Math.round(p) : p
        setActive(Math.round(p))
        ceiling = null
        const painting = paintingRef.current
        const text = blocks.current[Math.round(p)]
        if (!desk.matches && painting && text) {
          const box = painting.getBoundingClientRect()
          // offsetTop/offsetHeight ignore the text's fade-in movement
          const under = text.offsetTop + text.offsetHeight + 14
          ceiling = clamp(under / box.height, 0, 0.7) * 100
          ratio = box.width / box.height
        }
        return
      }
      ceiling = null
      // Two columns: the line the text is read on, a little below the middle
      const line = window.innerHeight * 0.55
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
      const dt = Math.min(64, last ? now - last : 16)
      last = now
      if (still || ceiling === null || ceilingShown === null) ceilingShown = ceiling
      else {
        ceilingShown += (ceiling - ceilingShown) * (1 - Math.exp(-dt / 160))
        if (Math.abs(ceiling - ceilingShown) < 0.05) ceilingShown = ceiling
      }

      if (hop) {
        hop.u = Math.min(1, hop.u + dt / 1100)
        hop.age += dt
        paintDirect(layers.current, hop.from, hop.to, hop.u, hop.was, floor())
        // Scrolling picks up again once the change has played and the page
        // has arrived at the stage (or the visitor has scrolled elsewhere)
        if (hop.u >= 1 && (Math.abs(target - hop.to) < 0.05 || hop.free || hop.age > 3000)) {
          shown = hop.to
          stage = hop.to
          hop = null
        }
        frame = requestAnimationFrame(tick)
        return
      }

      if (still) {
        shown = target
        stage = goal
      } else {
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
      paint(layers.current, shown, stage, floor())
      if (shown !== target || stage !== goal || ceilingShown !== ceiling) frame = requestAnimationFrame(tick)
      else last = 0
    }

    // Called when a stage button is pressed. A stage next to the one showing
    // is reached the usual way. Any other stage is gone to directly, and this
    // returns true so the caller knows the scene is not following the scroll.
    direct.current = (to) => {
      const from = hop ? (hop.u < 0.5 ? hop.from : hop.to) : Math.round(stage)
      if (still || Math.abs(to - from) < 2) return false
      hop = { from, to, u: 0, age: 0, free: false, was: lookAt(shown, floor()) }
      if (!frame) frame = requestAnimationFrame(tick)
      return true
    }
    // The visitor scrolling by hand takes over from a direct change
    const release = () => { if (hop) hop.free = true }

    function onScroll() {
      measure()
      if (!frame) frame = requestAnimationFrame(tick)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchmove', release, { passive: true })
    // The text changes height when a description is opened on a phone
    const sizes = new ResizeObserver(onScroll)
    blocks.current.forEach((el) => el && sizes.observe(el))
    return () => {
      sizes.disconnect()
      direct.current = null
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchmove', release)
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
    const behavior = still ? 'instant' : 'smooth'
    // Out of order: the scene goes straight to the stage instead of passing
    // through the ones between
    const straight = direct.current?.(i)
    if (window.matchMedia(PANORAMA).matches || !window.matchMedia(DESKTOP).matches) {
      const { start, range } = pinned(trackRef.current, cellRef.current)
      // While the painting is pinned nothing on screen moves with the page,
      // so the page can simply be put where the stage is
      const held = window.scrollY >= start - 1 && window.scrollY <= start + range + 1
      window.scrollTo({ top: start + (range * (i + 0.5)) / STAGES.length, behavior: straight && held ? 'instant' : behavior })
      return
    }
    el.scrollIntoView({ behavior, block: 'start' })
  }

  // The cue under the painting: on to the next stage, or past the last one
  function onward(e) {
    if (active < STAGES.length - 1) return jump(e, active + 1)
    // Past the pinned stretch, far enough to bring Surgery up under the header
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const { start, range } = pinned(trackRef.current, cellRef.current)
    window.scrollTo({ top: start + range + (afterRef.current?.offsetTop ?? 0), behavior: still ? 'instant' : 'smooth' })
  }
  const upNext = active < STAGES.length - 1 ? STAGES[active + 1].label : 'surgery and the rest of the page'

  const L = layers.current

  return (
    <section
      id="services"
      ref={(el) => { L.band = el }}
      className="day-section scroll-mt-28"
      style={{ '--day-tint': `rgb(${TINTS[0].join(' ')})` }}
    >
      <div className={`${WRAP} pt-14 md:pt-24`}>
        <Rise className="max-w-3xl">
          <h2 className={H2}>One practice, from your first visit through menopause.</h2>
          <p className={`${LEDE} mt-5`}>
            Think of it as a day at the ocean. The light changes and so does the water, and the same group of
            doctors is with you from sunrise to golden hour. You never have to start over somewhere new.
          </p>
        </Rise>
      </div>

      {/* Two columns on a small desktop window. On phones, tablets and wide
          desktop windows the painting is pinned, with the text laid over it
          and Surgery under it (index.css). */}
      <div
        className="day-band mt-8 lg:mt-12 lg:pt-12"
        style={{ '--day-horizon': `${HORIZON}%` }}
      >
      <div ref={trackRef} className="day-track">
      <div ref={cellRef} className={`day-cell ${WRAP} lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] lg:gap-x-16 xl:gap-x-24`}>
        {/* Stage buttons and painting stay pinned together, so it is always
            clear which stage is showing and how to get to the others */}
        <div className="day-pin sticky z-10 lg:order-2 lg:self-start -mx-5 md:mx-0">
        <nav aria-label="Stages of care" className="day-nav px-5 md:px-0 lg:py-2.5 lg:pb-4">
          <p className="lg:mb-3 font-label text-xs uppercase tracking-[0.14em] text-on-surface-variant">Where are you now?</p>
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
          ref={paintingRef}
          className="day-scene relative h-[var(--day-scene-h)] lg:h-[min(36rem,calc(100vh-17rem))] overflow-hidden bg-[#cfe0df]"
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
        {/* The painting fills the screen, so a moving arrow under it shows
            the page goes on. Tapping it moves on a stage. It sits in the
            middle: bottom right belongs to Klara. */}
        <button
          type="button"
          onClick={onward}
          aria-label={`Go on to ${upNext}`}
          className="day-cue items-center justify-center w-full"
        >
          <span className="day-cue-arrow grid place-items-center size-9 rounded-full border border-outline-variant bg-white/60 text-primary">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
            </svg>
          </span>
        </button>
        </div>

        <ol className="day-list lg:order-1">
          {STAGES.map((s, i) => (
            <li
              key={s.key}
              id={s.key}
              ref={(el) => { blocks.current[i] = el }}
              data-on={active === i}
              className="day-copy lg:flex lg:flex-col lg:justify-center lg:min-h-[70vh] lg:scroll-mt-[20vh]"
            >
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-label text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                <span>{s.time}</span>
                {s.tag && (
                  <span className="px-2.5 py-1 rounded-full border border-[#bb9b72] text-[#7d6238] normal-case tracking-normal text-[0.8rem]">
                    {s.tag}
                  </span>
                )}
              </p>
              {/* On phones the text shares the sky with the sun, so the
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
        <Surgery className="day-after-in" innerRef={afterRef} />
      </div>
      {/* The scrolling that moves the stages on while the block above is pinned */}
      <div className="day-run" aria-hidden="true" />
      </div>
      </div>

      <Surgery className="day-after-out" />
    </section>
  )
}
