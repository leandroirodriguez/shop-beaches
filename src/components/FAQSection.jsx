/**
 * Patient FAQ block for the service pages.
 *
 * Built on native <details>/<summary> rather than a JS accordion, for three
 * reasons: the answer text sits in the DOM even while collapsed, so crawlers
 * and language models read it without running our JavaScript; it opens and
 * closes with no JS at all; and the disclosure semantics come free, so no
 * aria-expanded wiring to get wrong. The open/close easing is CSS only
 * (.faq in index.css) and falls back to an instant toggle.
 *
 * Also emits FAQPage structured data. Google restricted FAQ rich results to
 * authoritative government and health sites back in 2023, so this is unlikely
 * to produce collapsible snippets in search results for a private practice —
 * it is here because it gives AI crawlers an unambiguous question-and-answer
 * mapping instead of leaving them to infer one from the markup.
 *
 * `items` come from src/content/faqs.js. The `review` field is editorial
 * metadata and is deliberately not rendered.
 */

import { Rise } from './practice/kit'
import { WRAP, H2, LEDE } from './practice/tokens'

export default function FAQSection({ heading, intro, items, id = 'faq' }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <section id={id} className="faq scroll-mt-28 bg-surface-container-lowest">
      <div className={`${WRAP} py-14 md:py-24 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <Rise className="lg:sticky lg:top-32 lg:self-start">
          <h2 className={H2}>{heading}</h2>
          {intro && <p className={`mt-5 md:mt-6 max-w-md ${LEDE}`}>{intro}</p>}
        </Rise>

        <div className="mt-8 lg:mt-0 border-b border-outline-variant">
          {items.map(item => (
            <details key={item.q} className="group border-t border-outline-variant">
              {/* list-none + the webkit rule remove the native disclosure
                  triangle in every browser we care about */}
              <summary className="flex items-start gap-5 py-5 md:py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="flex-1 font-headline text-lg md:text-xl leading-snug transition-colors group-hover:text-primary">
                  {item.q}
                </h3>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45"
                >
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="pb-7 pr-2 md:pr-10 text-on-surface-variant leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  )
}
