/**
 * Photo slots for the practice pages.
 *
 * Drop an image into src/assets/photos/ and it appears on the site — no code
 * change. The FILE NAME is the slot name (see the README in that folder for
 * the list). Until a file exists the page shows its fallback, or simply lays
 * out without a picture, so a missing photo never leaves a broken image.
 *
 * Resolved at build time by Vite, so this works in the prerendered HTML too.
 */
const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
})

const PHOTOS = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(),
    url,
  ]),
)

/** First of `names` that has a file, or null. */
export function photo(...names) {
  for (const name of names) {
    if (PHOTOS[name]) return PHOTOS[name]
  }
  return null
}
