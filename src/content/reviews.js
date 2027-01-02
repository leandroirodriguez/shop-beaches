// Google reviews on the practice home page.
//
// RATING is the fallback: what the page shows before the live numbers
// arrive, in local development, and whenever Google can't be reached.
// The live numbers come from /api/google-rating, refreshed about once a day.
//
// QUOTES are real 5-star Google reviews picked by hand. One is shown per
// visit, at random. Rules for adding one: 5 stars, says something specific,
// and no health details (no diagnoses, pregnancies, losses or procedures
// the patient had), since republishing those is a privacy risk for the
// patient. Never show the reviewer's name. `about` names the provider the
// review is about, if any.

import { useEffect, useState } from 'react'

export const REVIEWS_URL = 'https://share.google/FYrlh9BwE5FjjqBus'

const RATING = { rating: 4.8, count: 1517 }

export const QUOTES = [
  {
    quote: 'He is very methodical and does a great job with simple procedures as well as robotic surgeries. Although he has a lot of patients, he never seems to be in a hurry to get you out the door.',
    about: 'Dr. Rodriguez',
  },
]

const format = ({ rating, count }) => ({ rating: rating.toFixed(1), count: count.toLocaleString('en-US') })

// Rating and count, as display strings: { rating: '4.8', count: '1,517' }
export function useGoogleRating() {
  const [value, setValue] = useState(() => format(RATING))
  useEffect(() => {
    let live = true
    fetch('/api/google-rating')
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (live && data?.ok) setValue(format(data))
      })
      .catch(() => {})
    return () => { live = false }
  }, [])
  return value
}

// One quote per visit. The first render (and the prerendered page) always
// uses the first quote, so the server and browser agree; the pick happens
// after that.
export function useRotatingQuote() {
  const [quote, setQuote] = useState(QUOTES[0])
  useEffect(() => {
    if (QUOTES.length < 2) return
    const pick = QUOTES[Math.floor(Math.random() * QUOTES.length)]
    const id = requestAnimationFrame(() => setQuote(pick))
    return () => cancelAnimationFrame(id)
  }, [])
  return quote
}
