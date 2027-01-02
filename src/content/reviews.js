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
  {
    quote: 'I have nothing but praises for the way she practices medicine. She is so kind, thoughtful, and confident. A true grounding force for a time when you need as much support as possible.',
    about: 'Dr. Patel',
  },
  {
    quote: 'She takes the time to listen, answer all of my questions, and makes sure I never feel rushed. I really appreciate her bedside manner, attentiveness, and the way she makes you feel heard and valued as a patient.',
    about: 'Dr. Manek',
  },
  {
    quote: 'As a new patient to Beaches OBGYN, I was treated with kindness by the efficient and friendly staff. Dr. Richmond is knowledgeable and thorough and listened to my concerns and explained everything very well.',
    about: 'Dr. Richmond',
  },
  {
    quote: 'I’m glad I found Dr. Peter with Beaches OBGYN when I moved to the Jacksonville area. The practice is easy to reach between appts and takes care of my concerns quickly. Dr. Peter is knowledgeable and pleasant. I feel like she has ample time to talk with me and I feel like I’m getting good care.',
    about: 'Dr. Peter',
  },
  {
    quote: 'Malinda is always comforting and very personable. Malinda connected with me personally and alleviated any stress. Going to the gynecologist can be very nerve racking or awkward, but with proper guidance and an excellent team I never feel that way.',
    about: 'Malinda Moussa, APRN',
  },
  {
    quote: 'She was very kind, welcoming, and accommodating throughout my visit. She made me feel comfortable and took the time to listen and answer my questions. I would definitely recommend her to anyone looking for a caring OB-GYN.',
    about: 'Dr. Miller',
  },
  {
    quote: 'Long time patient but my first time with Katherine Dorsey and she was amazing! Very thorough, caring and efficient. The office is nice and the staff is very friendly.',
    about: 'Katherine Dorsey, APRN',
  },
  {
    quote: 'She took her time listening to my concerns and took care of my needs! Highly recommend this office!',
    about: 'Dr. Fischer',
  },
  {
    quote: 'Beaches OBGYN is a great practice for women of all ages and stages. Great location, nice office, wonderful staff.',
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

// One quote per visit, picked at random, and `next()` steps through the
// rest in order so a reader who keeps going sees every one. The first
// render (and the prerendered page) always uses the first quote, so the
// server and browser agree; the random pick happens after that.
export function useRotatingQuote() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (QUOTES.length < 2) return
    const start = Math.floor(Math.random() * QUOTES.length)
    const id = requestAnimationFrame(() => setIndex(start))
    return () => cancelAnimationFrame(id)
  }, [])
  const next = () => setIndex(i => (i + 1) % QUOTES.length)
  return { ...QUOTES[index], index, next, many: QUOTES.length > 1 }
}
