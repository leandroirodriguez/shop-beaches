// Plan lookup for the New Patients page. The patient types what is on their
// insurance card, or taps a carrier, and sees where each matching plan stands
// on our list: in network, call us to confirm, or not in network.
//
// The list is a guide and never a promise of coverage, so the notice at the
// bottom is always on screen, whatever the search shows.

import { useId, useState } from 'react'
import { CARRIERS, LIST_YEAR } from '../../content/insurance'
import { CallOrText } from './kit'

const GROUPS = [
  { status: 'in', label: 'In network', tone: 'text-primary' },
  { status: 'ask', label: 'Call us to confirm', tone: 'text-secondary' },
  { status: 'out', label: 'Not in network', tone: 'text-on-surface-variant' },
]

// Words people add that are on no plan name ("Aetna insurance", "my Cigna plan").
const FILLER = new Set(['insurance', 'plan', 'plans', 'health', 'healthcare', 'the', 'my', 'of', 'and', 'a', 'i', 'have'])

const flat = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

/**
 * Carriers with the plans that match what was typed. The whole phrase is
 * tried first, spaces ignored, so "my blue" finds myBlue and nothing else;
 * failing that, every word has to appear somewhere in the carrier or plan.
 * An empty search matches nothing.
 */
function search(text, carrier) {
  const words = flat(text).split(' ').filter(w => w && !FILLER.has(w))
  if (!words.length && !carrier) return []
  const phrase = flat(text).replace(/ /g, '')
  const pool = CARRIERS.filter(c => !carrier || c.name === carrier)
  const pick = test =>
    pool
      .map(c => {
        const brand = flat(`${c.name} ${c.also || ''}`)
        return { ...c, plans: c.plans.filter(p => test(`${brand} ${flat(`${p.name} ${p.also || ''}`)}`)) }
      })
      .filter(c => c.plans.length)

  const exact = phrase ? pick(hay => hay.replace(/ /g, '').includes(phrase)) : []
  if (exact.length) return exact
  return pick(hay => {
    const tight = hay.replace(/ /g, '')
    return words.every(w => hay.includes(w) || tight.includes(w))
  })
}

export default function InsuranceCheck() {
  const [text, setText] = useState('')
  const [carrier, setCarrier] = useState(null)
  const field = useId()

  const asked = Boolean(text.trim() || carrier)
  const found = search(text, carrier)

  return (
    <div>
      <label htmlFor={field} className="block text-sm text-on-surface-variant">Find your plan</label>
      <input
        id={field}
        type="search"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Plan name on your card"
        autoComplete="off"
        enterKeyHint="search"
        className="insurance-field mt-1 w-full bg-transparent border-0 border-b border-outline py-3 font-headline text-2xl md:text-[1.75rem] leading-tight text-on-surface placeholder:text-on-surface-variant/60 rounded-none"
      />

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Or pick your insurance company">
        {CARRIERS.map(c => {
          const on = carrier === c.name
          return (
            <button
              key={c.name}
              type="button"
              aria-pressed={on}
              onClick={() => setCarrier(on ? null : c.name)}
              className={`inline-flex items-center min-h-11 px-4 rounded-full border text-[0.95rem] whitespace-nowrap transition-colors duration-300 ${
                on
                  ? 'bg-primary border-primary text-on-primary'
                  : 'border-outline-variant text-on-surface hover:border-primary hover:text-primary'
              }`}
            >
              {c.name}
            </button>
          )
        })}
      </div>

      <div aria-live="polite" className="mt-8">
        {asked && !found.length && (
          <p className="border-t border-outline-variant pt-6 text-on-surface leading-relaxed">
            We don’t see that plan on our list. That is not a no: lists like
            this one never cover every plan. Call or text us and we will check
            yours.
          </p>
        )}

        {found.map(c => (
          <section key={c.name} className="border-t border-outline-variant pt-6 pb-2">
            <h3 className="font-headline text-2xl leading-snug">{c.name}</h3>
            {GROUPS.map(g => {
              const plans = c.plans.filter(p => p.status === g.status)
              if (!plans.length) return null
              return (
                <div key={g.status} className="mt-5">
                  <p className={`font-label text-xs uppercase tracking-[0.14em] ${g.tone}`}>{g.label}</p>
                  <ul className="mt-2">
                    {plans.map(p => (
                      <li key={p.name} className="py-2.5 border-b border-outline-variant/60 last:border-b-0 leading-snug">
                        <span className={g.status === 'out' ? 'text-on-surface-variant' : ''}>{p.name}</span>
                        {p.note && <span className="block mt-0.5 text-sm text-on-surface-variant">{p.note}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </section>
        ))}
      </div>

      <div className="mt-6 border-t border-outline pt-6 text-on-surface-variant leading-relaxed">
        <p>
          <strong className="font-semibold text-on-surface">This list is a guide, not a guarantee of coverage.</strong>{' '}
          Networks change during the year, and what a plan pays depends on
          your own active policy. We confirm your coverage and benefits with
          your insurance company before your first visit.
        </p>
        <CallOrText className="mt-3" />
        <p className="mt-3 text-sm">Plan list updated for {LIST_YEAR}.</p>
      </div>
    </div>
  )
}
