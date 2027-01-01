// Shared building blocks for the practice pages (/mainclone and the pages
// it links to). Header and footer live in ../PracticeChrome and are not
// touched from here.
//
// Layout notes that apply to everything below:
//   - Phones first. Most visitors arrive on one, so every block is designed
//     at 390px and widened from there.
//   - The Klara "Message us" button is fixed to the bottom-right corner of
//     the live site (about 150 x 60px on a phone). Nothing here is fixed or
//     sticky at the bottom of the screen, and <PracticePage> adds a strip of
//     space under the footer on phones so its last links can scroll clear.

import { useEffect, useRef } from 'react'
import { PracticeHeader, PracticeFooter, APPOINTMENT_URL } from '../PracticeChrome'
import { photo } from '../../content/photos'
import { WRAP, H2, LEDE, PHONE, TEXT } from './tokens'


/* ---------- Scroll reveal ---------- */

let observer
function watch(el) {
  if (typeof IntersectionObserver === 'undefined') {
    el.setAttribute('data-in', '')
    return () => {}
  }
  if (!observer) {
    observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in', '')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
  }
  observer.observe(el)
  return () => observer.unobserve(el)
}

/** Fades its content up when it scrolls into view. `delay` in ms staggers siblings. */
export function Rise({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => watch(ref.current), [])
  return (
    <Tag
      ref={ref}
      className={`rise ${className}`}
      style={delay ? { ...style, '--rise-delay': `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* ---------- Page shell ---------- */

export function PracticePage({ children }) {
  return (
    <div className="practice text-on-surface">
      <PracticeHeader />
      <main>{children}</main>
      <PracticeFooter />
      {/* Clearance for the Klara button, so the footer's last row is not
          trapped underneath it on a phone */}
      <div className="h-16 md:hidden" aria-hidden="true" />
    </div>
  )
}

/* ---------- Links and buttons ---------- */

function Arrow() {
  return (
    <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
      &rarr;
    </span>
  )
}

const BUTTON_TONES = {
  primary: 'bg-primary text-on-primary hover:bg-on-primary-container',
  light: 'bg-surface text-primary hover:bg-white',
}

export function Button({ href = APPOINTMENT_URL, tone = 'primary', className = '', children, ...rest }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3 rounded-full font-label text-sm whitespace-nowrap transition-colors duration-300 ${BUTTON_TONES[tone]} ${className}`}
      {...rest}
    >
      {children}
      <Arrow />
    </a>
  )
}

export function ArrowLink({ href, className = '', children, ...rest }) {
  return (
    <a href={href} className={`group inline-flex items-center gap-2 py-2 font-medium text-primary ${className}`} {...rest}>
      <span className="link-draw">{children}</span>
      <Arrow />
    </a>
  )
}

/** "Call (904)… or text (904)…" — both numbers are tap-to-dial on a phone. */
export function CallOrText({ className = '' }) {
  return (
    <p className={className}>
      Call <a href={PHONE.href} className="inline-block py-2.5 -my-2.5 text-primary font-medium whitespace-nowrap link-draw">{PHONE.label}</a>
      {' '}or text <a href={TEXT.href} className="inline-block py-2.5 -my-2.5 text-primary font-medium whitespace-nowrap link-draw">{TEXT.label}</a>
    </p>
  )
}

/* ---------- Hero ---------- */

// The flyover is real drone footage of Jacksonville Beach. Phones, visitors
// on data saver and anyone who asked for reduced motion get the still frame;
// the 10 MB video only loads on larger screens.
function HeroVideo({ src, poster, alt }) {
  const ref = useRef(null)
  useEffect(() => {
    const video = ref.current
    const wide = window.matchMedia('(min-width: 768px)').matches
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!video || !wide || still || navigator.connection?.saveData) return
    video.src = src
    video.play().catch(() => {})
  }, [src])
  return (
    <video
      ref={ref}
      poster={poster}
      aria-label={alt}
      muted
      loop
      playsInline
      preload="none"
      className="w-full h-full object-cover"
    />
  )
}

/**
 * Text on the left, one picture on the right (below the text on a phone).
 * With no picture it is a plain typographic opening.
 *
 * media: { slots: [photo slot names], fallback, alt, video, poster, contain,
 *          focus, wide, wideSlots, position, tint, tall, tallSlots, tallPosition }
 *   focus: which part of the picture to keep when the frame crops it, e.g. '20% 50%'
 *
 * `wide` changes the desktop layout only: the picture or video runs the full
 * width of the page in a widescreen band and the text sits over its left
 * side, on a haze of the page color (.hero-wash in index.css).
 *
 * `wideSlots` names a second picture made for that band (21:9, subject on
 * the right, quiet on the left). Desktop loads it instead; phones and
 * tablets keep the regular 4:3 picture.
 *
 * `position` does for the wide picture what `focus` does for the regular
 * one: it chooses which part survives the crop on very wide screens
 * (e.g. 'center 30%' keeps more of the top).
 *
 * `tall` changes the phone layout only: the picture takes all of the first
 * screen that the text does not need. The headline sits over its top on a
 * haze of the page color and the button sits at its foot; the intro
 * sentence and the phone numbers follow in small type just below it, still
 * on the first screen. `tallSlots` names a picture made for that frame
 * (4:5, open sky in the upper half, sun low over the horizon) and
 * `tallPosition` is its object-position.
 *
 * `tint` recolors the picture or video in the site's teal, from deep teal
 * in the shadows to sea mist in the highlights (.hero-tint in index.css).
 * It is for studio footage on white, which otherwise sits apart from the
 * painted heroes on the other pages.
 */
export function PageHero({ title, lede, media, home = false, children }) {
  const src = media ? photo(...(media.slots || [])) || media.fallback : null
  const hasMedia = Boolean(src || media?.video)
  const wide = hasMedia && Boolean(media.wide)
  const wideSrc = wide && src ? photo(...(media.wideSlots || [])) : null
  const tall = Boolean(src && media.tall)
  const tallSrc = tall ? photo(...(media.tallSlots || [])) : null
  const layout = wide
    ? 'lg:flex lg:items-center lg:min-h-[min(56.25vw,calc(100svh-12rem),44rem)]'
    : hasMedia ? 'lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:items-center' : ''
  const frame = wide
    ? 'lg:absolute lg:inset-0 lg:aspect-auto'
    : 'lg:aspect-[5/6] lg:max-h-[640px] lg:w-full lg:my-10'

  return (
    <section className={`border-b border-outline-variant/50 ${wide ? 'relative lg:overflow-hidden' : ''} ${tall ? 'hero-tall' : ''}`}>
      <div className={`${WRAP} ${layout} ${tall ? 'max-md:flex max-md:flex-col max-md:min-h-[calc(100svh-10rem)]' : ''}`}>
        <div
          className={`pt-10 pb-9 md:pt-16 md:pb-14 ${wide ? 'relative z-10 lg:py-20 lg:max-w-[36rem]' : hasMedia ? 'lg:py-20' : 'lg:pt-24 lg:pb-20 max-w-4xl'} ${
            tall ? 'max-md:relative max-md:flex max-md:flex-col max-md:flex-1 max-md:min-h-[19rem] max-md:pt-7 max-md:pb-5' : ''
          }`}
        >
          {tall && (
            <div className="hero-media md:hidden absolute inset-y-0 -inset-x-5 overflow-hidden bg-surface-container" aria-hidden="true">
              <img
                src={tallSrc || src}
                alt=""
                className="w-full h-full object-cover"
                style={{ objectPosition: tallSrc ? media.tallPosition : media.focus }}
              />
              <div className="hero-wash-tall absolute inset-0" />
            </div>
          )}
          <h1
            className={`hero-in relative font-headline tracking-[-0.015em] leading-[1.04] ${
              home ? 'text-[2.6rem] md:text-6xl xl:text-[4.25rem]' : 'text-[2.4rem] md:text-[3.5rem] xl:text-6xl'
            }`}
          >
            {title}
          </h1>
          {lede && (
            <p className={`hero-in mt-6 md:mt-7 max-w-xl ${LEDE} ${tall ? 'max-md:hidden' : ''}`} style={{ '--d': '120ms' }}>
              {lede}
            </p>
          )}
          {children && (
            <div className={`hero-in relative mt-8 md:mt-10 ${tall ? 'hero-tall-actions max-md:mt-auto' : ''}`} style={{ '--d': '240ms' }}>
              {children}
            </div>
          )}
        </div>

        {tall && (
          <div className="md:hidden pt-4 pb-8 text-[0.9375rem] leading-[1.5] text-on-surface-variant">
            {/* The bottom padding is sized so that, on the first screen, only
                the short phone line sits level with the round Message us
                button; the intro sentence ends above it. */}
            {lede && <p>{lede}</p>}
            {/* Scales down a little on narrow phones so the line ends
                before the round Message us button in the corner. */}
            <CallOrText className="mt-2 text-[min(0.9375rem,3.85vw)]" />
          </div>
        )}

        {hasMedia && (
          <div
            className={`hero-media overflow-hidden -mx-5 md:mx-0 aspect-[3/2] md:aspect-[16/9] ${frame} ${
              media.contain ? 'bg-white' : 'bg-surface-container'
            } ${media.tint ? 'hero-tint relative' : ''} ${tall ? 'max-md:hidden' : ''}`}
          >
            {media.video && !src ? (
              <HeroVideo src={media.video} poster={media.poster} alt={media.alt} />
            ) : (
              <picture className="contents">
                {wideSrc && <source media="(min-width: 1024px)" srcSet={wideSrc} />}
                <img
                  src={src}
                  alt={media.alt}
                  className={`w-full h-full ${media.contain ? 'object-contain p-6 md:p-10' : 'object-cover'} ${
                    media.focus ? '[object-position:var(--hero-focus)]' : ''
                  } ${wideSrc ? 'lg:[object-position:var(--hero-pos)]' : ''}`}
                  style={{ '--hero-focus': media.focus, '--hero-pos': media.position || '50% 50%' }}
                />
              </picture>
            )}
          </div>
        )}
      </div>
      {wide && (
        <div
          className={`hero-wash ${media.tint ? 'hero-wash-strong' : ''} hidden lg:block absolute inset-0 pointer-events-none`}
          aria-hidden="true"
        />
      )}
    </section>
  )
}

/** The usual pair under a hero: book, or call/text. */
export function HeroActions({ cta = 'Request an appointment', href = APPOINTMENT_URL }) {
  return (
    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-7 gap-y-4">
      <Button href={href} className="w-full sm:w-auto shrink-0">{cta}</Button>
      <CallOrText className="hero-call text-on-surface-variant" />
    </div>
  )
}

/* ---------- Repeating layouts ---------- */

/**
 * Heading in a narrow left column, content in a wide right column; stacked on
 * a phone. The pattern most sections on these pages use.
 */
export function Split({ title, intro, children, className = '', id }) {
  return (
    <section id={id} className={`scroll-mt-28 ${className}`}>
      <div className={`${WRAP} py-14 md:py-24 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <Rise className="lg:sticky lg:top-32 lg:self-start">
          <h2 className={H2}>{title}</h2>
          {intro && <div className={`mt-5 md:mt-6 max-w-md space-y-4 ${LEDE}`}>{intro}</div>}
        </Rise>
        <div className="mt-9 lg:mt-0">{children}</div>
      </div>
    </section>
  )
}

/** Titled entries separated by hairlines that draw in as each one appears. */
export function Entries({ items, columns = 1 }) {
  return (
    <div className={columns === 2 ? 'grid sm:grid-cols-2 sm:gap-x-12' : ''}>
      {items.map((item, i) => (
        <Rise key={item.title} delay={columns === 2 ? (i % 2) * 90 : 0} className="relative pt-6 pb-7">
          <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
          <h3 className="font-headline text-xl md:text-[1.4rem] leading-snug">{item.title}</h3>
          <p className="mt-2 text-on-surface-variant leading-relaxed">{item.text}</p>
          {item.href && (
            <ArrowLink href={item.href} className="mt-2 text-sm">{item.cta}</ArrowLink>
          )}
        </Rise>
      ))}
    </div>
  )
}

/** Short one-line items in a ruled list. */
export function RuledList({ items, columns = 1, className = '' }) {
  return (
    <ul className={`${columns === 2 ? 'grid grid-cols-1 sm:grid-cols-2 sm:gap-x-12' : ''} ${className}`}>
      {items.map((item, i) => (
        <Rise as="li" key={item} delay={i * 50} className="relative py-4 font-headline text-xl md:text-2xl leading-snug">
          <span className="draw absolute inset-x-0 top-0 h-px bg-outline-variant" />
          {item}
        </Rise>
      ))}
    </ul>
  )
}

/* ---------- Patient app showcase (OB Prenatal Guide, GYN Wellness) ---------- */

function PhoneShot({ src, alt, label }) {
  return (
    <figure className="snap-center shrink-0 w-[58vw] max-w-[15rem] md:w-auto md:max-w-none">
      <div className="overflow-hidden rounded-[1.6rem] border-[5px] border-[#0f1a1f] bg-[#0f1a1f] shadow-[0_24px_48px_-20px_rgb(0_0_0_/_0.55)]">
        <img src={src} alt={alt} loading="lazy" className="block w-full rounded-[1.25rem]" />
      </div>
      <figcaption className="mt-4 text-sm text-on-primary/75 text-center">{label}</figcaption>
    </figure>
  )
}

/** `action` ({ label, href }, a button that opens the app) and `note` are optional. */
export function AppShowcase({ title, lede, shots, features, note, action }) {
  return (
    <section className="bg-primary text-on-primary overflow-hidden">
      <div className={`${WRAP} py-14 md:py-24`}>
        <Rise className="max-w-2xl">
          <h2 className={H2}>{title}</h2>
          <p className="mt-5 md:mt-6 text-on-primary/80 text-[1.0625rem] md:text-lg leading-relaxed">{lede}</p>
        </Rise>

        {/* A swipeable strip on phones, an even row from tablet up */}
        <Rise className="strip mt-10 md:mt-14 -mx-5 px-5 md:mx-0 md:px-0 flex md:grid md:grid-cols-4 gap-5 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory">
          {shots.map(s => (
            <PhoneShot key={s.src} {...s} />
          ))}
        </Rise>

        <dl className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
          {features.map((f, i) => (
            <Rise key={f.title} delay={(i % 3) * 80} className="relative py-5">
              <span className="draw absolute inset-x-0 top-0 h-px bg-on-primary/25" />
              <dt className="font-headline text-lg leading-snug">{f.title}</dt>
              <dd className="mt-1.5 text-sm text-on-primary/75 leading-relaxed">{f.text}</dd>
            </Rise>
          ))}
        </dl>

        {action && (
          <p className="mt-8">
            <Button href={action.href} tone="light" target="_blank" rel="noopener">{action.label}</Button>
          </p>
        )}
        {note && <p className={`${action ? 'mt-5' : 'mt-8'} text-on-primary/80`}>{note}</p>}
      </div>
    </section>
  )
}

/* ---------- Closing ---------- */

/** Last block before the footer: one line, how to reach us, one button. */
export function Closing({ title, children, cta = 'Request an appointment', href = APPOINTMENT_URL }) {
  return (
    <section className="bg-surface-container">
      <Rise className={`${WRAP} py-14 md:py-20 lg:flex lg:items-end lg:justify-between lg:gap-16`}>
        <div className="max-w-2xl">
          <h2 className={H2}>{title}</h2>
          {children && <div className={`mt-5 ${LEDE}`}>{children}</div>}
          <CallOrText className={`mt-5 ${LEDE}`} />
        </div>
        <Button href={href} className="mt-8 lg:mt-0 w-full sm:w-auto shrink-0">{cta}</Button>
      </Rise>
    </section>
  )
}
