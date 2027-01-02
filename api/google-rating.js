/* global process */
// The practice's current Google star rating and review count, for the
// home page. Only those two numbers are read: no review text, no names.
//
// Needs GOOGLE_PLACES_API_KEY (a Google Cloud key with "Places API (New)"
// enabled). GOOGLE_PLACE_ID is optional; without it the practice is found
// by name, which costs one extra lookup per refresh.
//
// The answer is cached at Vercel's edge for a day, so Google is asked about
// once a day however many people visit. Any failure answers { ok: false }
// and the page keeps the numbers written into it.

const SEARCH = 'Beaches OBGYN, 1577 Roberts Drive, Jacksonville Beach, FL 32250'

async function lookup(key) {
  const headers = { 'X-Goog-Api-Key': key }
  const id = process.env.GOOGLE_PLACE_ID
  if (id) {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`, {
      headers: { ...headers, 'X-Goog-FieldMask': 'id,rating,userRatingCount' },
    })
    if (!r.ok) throw new Error(`places ${r.status}`)
    return r.json()
  }
  const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json', 'X-Goog-FieldMask': 'places.id,places.rating,places.userRatingCount' },
    body: JSON.stringify({ textQuery: SEARCH, pageSize: 1 }),
  })
  if (!r.ok) throw new Error(`places search ${r.status}`)
  const data = await r.json()
  return data.places?.[0]
}

export default async function handler(req, res) {
  const key = process.env.GOOGLE_PLACES_API_KEY
  let body = { ok: false }
  if (key) {
    try {
      const place = await lookup(key)
      if (place && typeof place.rating === 'number' && Number.isInteger(place.userRatingCount)) {
        body = { ok: true, rating: place.rating, count: place.userRatingCount, placeId: place.id }
      }
    } catch (err) {
      console.error('google-rating', err.message)
    }
  }
  // A day at the edge; if Google is down when it expires, keep serving the
  // last good answer for up to a week while it retries.
  res.setHeader('Cache-Control', body.ok ? 'public, s-maxage=86400, stale-while-revalidate=604800' : 'public, s-maxage=600')
  res.status(200).json(body)
}
