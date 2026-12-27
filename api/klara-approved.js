// Tells the "Message us" button whether Klara will show its message page
// inside this website.
//
// Klara's message page refuses to appear inside a site unless that site's
// address is on the practice's approved list at Klara. The browser is not
// allowed to read that list directly, so this function reads it and answers
// for the address it was called on. No patient information is involved:
// the only inputs are the public widget id and this site's own hostname.
//
// Both Klara addresses below are the ones Klara's own widget script uses.
// They are not documented, so any failure answers "not approved" and the
// button falls back to opening Klara in a new tab.

const WIDGET_ID = '3e07681d-2921-4e14-b09b-5ad331582c30'

export default async function handler(req, res) {
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').toLowerCase()
  let approved = false
  let teamId = null
  try {
    const info = await fetch(`https://widget.klara.com/team_info?widget_id=${WIDGET_ID}&limit=1`).then((r) => r.json())
    teamId = info?.team?.encrypted_id || null
    if (teamId && host) {
      const domains = await fetch(`https://api.klara.com/api/public/teams/${encodeURIComponent(teamId)}/team_domains`).then((r) => r.json())
      approved = Array.isArray(domains) && domains.some((d) => typeof d === 'string' && d && host.includes(d.toLowerCase()))
    }
  } catch {
    approved = false
  }
  // Short cache: a newly approved address is picked up within a few minutes
  res.setHeader('Cache-Control', 'public, s-maxage=300, max-age=300')
  res.status(200).json({ approved, teamId: approved ? teamId : null })
}
