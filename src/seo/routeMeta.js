import { BLOG_POSTS, postPath } from '../content/blog.js'

/**
 * Per-route title, description and canonical path.
 *
 * One map, two consumers:
 *   - <RouteMeta> renders these into <head> at runtime, so client-side
 *     navigation updates the tab title and meta tags
 *   - scripts/prerender.js reads the same map to write real <head> tags into
 *     the static HTML, which is what non-JS crawlers actually read
 *
 * Keep titles under about 60 characters and descriptions under about 155, or
 * search engines truncate them.
 */

// CHANGE THIS if the practice pages move to their own domain. It only affects
// the canonical URLs and og:url — get it wrong and canonicals point at pages
// that do not exist.
export const SITE_URL = 'https://shop.beachesobgyn.com'

/**
 * Whether the practice pages may be indexed by search engines.
 *
 * FALSE while these remain prototypes. They reproduce the content of the live
 * toplinemd.com/beaches-obgyn site, and two pages competing for the same
 * queries splits the practice's own search presence rather than growing it.
 * So every practice route ships `noindex, nofollow` and no sitemap is written.
 *
 * ── TO GO LIVE, when these pages become the practice's real website ──
 *   1. flip this to true
 *   2. set SITE_URL above to the domain they will actually be served from
 *   3. rebuild — the robots tags disappear and sitemap.xml starts being
 *      written, listing every route in PRACTICE_ROUTES
 *   4. submit that sitemap in Google Search Console, and retire or redirect
 *      the toplinemd pages so the two never compete
 *
 * Note this deliberately does NOT block crawling — no robots.txt Disallow.
 * A disallowed page is never fetched, so the noindex tag is never read, and
 * the URL can still surface bare in results. Letting crawlers in to read
 * "noindex" is what actually keeps these pages out.
 */
export const PRACTICE_PAGES_INDEXABLE = false

const DEFAULT_META = {
  title: 'Beaches OBGYN Shop',
  description:
    'OBGYN-approved supplements and wellness products, carefully curated for every stage of your health journey.',
}

export const ROUTE_META = {
  '/': DEFAULT_META,

  '/mainclone': {
    title: 'Beaches OBGYN | Women’s Healthcare in Jacksonville Beach, FL',
    description:
      'Physician-owned obstetrics and gynecology in Jacksonville Beach since 1997. Deliveries at Baptist Medical Center Beaches, two offices, 4.8 stars across 1,500+ Google reviews.',
  },

  '/obclone': {
    title: 'Obstetrics & Prenatal Care | Beaches OBGYN, Jacksonville Beach',
    description:
      'Prenatal care and delivery at Baptist Medical Center Beaches. You meet every physician on the delivery team during your prenatal visits. Common pregnancy questions answered.',
  },

  '/gynclone': {
    title: 'Gynecology Services | Beaches OBGYN, Jacksonville Beach FL',
    description:
      'Well-woman exams, contraception, fibroids, infertility and sexual health care in Jacksonville Beach. Answers to the questions patients ask us most.',
  },

  '/misclone': {
    title: 'Minimally Invasive & Robotic Surgery | Beaches OBGYN',
    description:
      'Laparoscopic, hysteroscopic and da Vinci robotic gynecologic surgery in Jacksonville Beach, with smaller incisions and shorter recovery. Common questions answered.',
  },

  '/hrtclone': {
    title: 'Menopause & Hormone Health | Beaches OBGYN, Jacksonville Beach',
    description:
      'Perimenopause, menopause and hormone replacement therapy in Jacksonville Beach. Is HRT safe? Who is a candidate? Answers from our physicians.',
  },

  '/aboutclone': {
    title: 'Our Physicians | Beaches OBGYN, Jacksonville Beach FL',
    description:
      'Meet the obstetricians, gynecologists and advanced practice providers caring for women across the Jacksonville Beaches.',
  },

  '/newclone': {
    title: 'New Patients | Beaches OBGYN, Jacksonville Beach FL',
    description:
      'What to expect at your first visit, the insurance plans we work with, forms to bring, and how to request an appointment with Beaches OBGYN in Jacksonville Beach.',
  },

  '/contactclone': {
    title: 'Contact & Locations | Beaches OBGYN, Jacksonville Beach FL',
    description:
      'Two offices: Roberts Drive in Jacksonville Beach and RG Skinner Parkway in Jacksonville. Call (904) 241-9775 or text (904) 441-6725.',
  },

  '/blogclone': {
    title: 'Blog | Beaches OBGYN, Jacksonville Beach FL',
    description:
      'News from Beaches OBGYN and answers to the questions our patients ask most, from the physicians and nurse practitioners in Jacksonville Beach.',
  },

  // One entry per post, from src/content/blog.js
  ...Object.fromEntries(
    BLOG_POSTS.map(post => [postPath(post.slug), { title: `${post.title} | Beaches OBGYN`, description: post.description }]),
  ),

  '/shop': {
    title: 'Shop All | Beaches OBGYN',
    description:
      'Supplements and wellness products hand-picked by our physicians for every stage of your health journey. Never sponsored.',
  },

  '/blog': {
    title: 'Blog | Beaches OBGYN',
    description:
      'Women’s health writing from the physicians of Beaches OBGYN — pregnancy, gynecology, menopause and everyday wellness.',
  },
}

// Routes prerendered to static HTML at build time.
//
// Only the practice pages. They render entirely from constants in the source,
// so what a crawler gets is exactly what a browser gets. Everything else is
// left out on purpose: /, /shop, /blog and the :slug routes load their content
// from Supabase inside an effect, which does not run during prerendering, so
// they would emit HTML showing an empty product grid or no posts. Publishing
// that is worse than publishing nothing.
//
// Those routes still get correct per-route <head> tags at runtime via
// <RouteMeta>. Prerendering them properly means fetching Supabase at build
// time — a reasonable next step, but a separate one.
export const PRACTICE_ROUTES = [
  '/mainclone',
  '/obclone',
  '/gynclone',
  '/misclone',
  '/hrtclone',
  '/aboutclone',
  '/newclone',
  '/contactclone',
  '/blogclone',
  ...BLOG_POSTS.map(post => postPath(post.slug)),
]

export const PRERENDER_ROUTES = PRACTICE_ROUTES

export function metaForPath(pathname) {
  return ROUTE_META[pathname] || DEFAULT_META
}

/**
 * The robots directive for a route, or null to emit no tag at all.
 *
 * Returns a value only for the practice pages, and only while they are held
 * back. The shop routes are never touched by this.
 */
export function robotsFor(pathname) {
  if (PRACTICE_PAGES_INDEXABLE) return null
  return PRACTICE_ROUTES.includes(pathname) ? 'noindex, nofollow' : null
}
