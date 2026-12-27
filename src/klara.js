// The "Message us" button and, where Klara allows it, the message panel.
//
// Klara is the practice's HIPAA-compliant messaging service. Everything the
// patient types goes into Klara's own page; this file only opens that page.
//
//   - The button rests as a small round icon in the bottom-right corner. It
//     shows its "Message us" label for a few seconds when a page loads and
//     again on hover or keyboard focus. One tap or click opens Klara.
//   - Klara's page only appears inside websites whose address the practice
//     has registered with Klara. /api/klara-approved says whether this one
//     is. If it is, the page opens in a panel here; if not (or if the check
//     fails), the button is a plain link that opens Klara in a new tab.
//   - Left off the staff-only /admin screens.

const WIDGET_ID = '3e07681d-2921-4e14-b09b-5ad331582c30'
const KLARA_ORIGIN = 'https://patient.klara.com'
const KLARA_URL = `${KLARA_ORIGIN}/#/widget/${WIDGET_ID}`
const CACHE_KEY = 'klara-approved'

const ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>'
const CLOSE =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'

async function checkApproved() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
    if (cached && typeof cached.approved === 'boolean') return cached
  } catch { /* no storage: ask every time */ }
  try {
    const answer = await fetch('/api/klara-approved').then((r) => r.json())
    const result = { approved: answer.approved === true && !!answer.teamId, teamId: answer.teamId || null }
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(result)) } catch { /* ignore */ }
    return result
  } catch {
    return { approved: false, teamId: null }
  }
}

export function mountKlara() {
  if (typeof window === 'undefined') return
  if (/^\/admin(\/|$)/.test(window.location.pathname)) return
  if (document.querySelector('.klara-btn')) return

  const button = document.createElement('a')
  button.className = 'klara-btn is-wide'
  button.href = KLARA_URL
  button.target = '_blank'
  button.rel = 'noopener'
  button.setAttribute('aria-label', 'Message us securely through Klara')
  button.innerHTML = `${ICON}<span class="klara-btn__label">Message us</span>`
  document.body.appendChild(button)

  // Show the label briefly, then rest as the round icon
  const shrink = () => {
    button.classList.remove('is-wide')
    window.removeEventListener('scroll', onScroll)
  }
  const onScroll = () => { if (window.scrollY > 40) shrink() }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.setTimeout(shrink, 4000)

  let klara = { approved: false, teamId: null }
  checkApproved().then((answer) => {
    klara = answer
    if (klara.approved) button.setAttribute('aria-haspopup', 'dialog')
  })

  let panel = null
  let frame = null

  function close() {
    if (!panel) return
    panel.hidden = true
    document.documentElement.classList.remove('klara-open')
    button.setAttribute('aria-expanded', 'false')
    button.focus()
  }

  function open() {
    if (!panel) {
      panel = document.createElement('div')
      panel.className = 'klara-panel'
      panel.setAttribute('role', 'dialog')
      panel.setAttribute('aria-label', 'Message Beaches OBGYN')
      panel.innerHTML =
        `<div class="klara-panel__bar"><span class="klara-panel__title">${ICON}Message us</span>` +
        `<a class="klara-panel__tab" href="${KLARA_URL}" target="_blank" rel="noopener">Open in a new tab</a>` +
        `<button type="button" class="klara-panel__close" aria-label="Close messages">${CLOSE}</button></div>`
      frame = document.createElement('iframe')
      frame.title = 'Message us'
      frame.src = KLARA_URL
      frame.allow = 'publickey-credentials-get *; publickey-credentials-create *'
      panel.appendChild(frame)
      document.body.appendChild(panel)
      panel.querySelector('.klara-panel__close').addEventListener('click', close)
      panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') close() })
    }
    panel.hidden = false
    document.documentElement.classList.add('klara-open')
    button.setAttribute('aria-expanded', 'true')
    panel.querySelector('.klara-panel__close').focus()
  }

  // Klara's page asks the site it sits in for the practice's team id, then
  // checks this site's address against the approved list before showing
  // itself. Klara's own widget answers the same way.
  window.addEventListener('message', (e) => {
    if (e.origin !== KLARA_ORIGIN || e.data !== 'sendTeamId') return
    if (!frame || e.source !== frame.contentWindow || !klara.teamId) return
    e.source.postMessage(klara.teamId, KLARA_ORIGIN)
  })

  button.addEventListener('click', (e) => {
    if (!klara.approved) return // plain link: new tab
    e.preventDefault()
    if (panel && !panel.hidden) close()
    else open()
  })
}
