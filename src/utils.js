import { profile } from './data'

// Share the portfolio: native share sheet on phones, copy the link elsewhere.
export async function sharePortfolio(notify) {
  const url = window.location.origin + window.location.pathname
  const data = { title: `${profile.name}: Portfolio`, text: profile.tagline, url }
  if (navigator.share) {
    try {
      await navigator.share(data)
    } catch {
      // user closed the share sheet: nothing to do
    }
    return
  }
  try {
    await navigator.clipboard.writeText(url)
    notify('Portfolio link copied to clipboard')
  } catch {
    notify('Could not copy the link')
  }
}

// Build a vCard so visitors can save the contact on their phone or computer.
export function downloadVCard() {
  const [first, ...rest] = profile.name.split(' ')
  const card = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${rest.join(' ')};${first};;;`,
    `FN:${profile.name}`,
    'TITLE:Software Developer',
    `TEL;TYPE=CELL:${profile.phoneRaw}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `URL:${profile.linkedin}`,
    `URL:${profile.github}`,
    `ADR;TYPE=WORK:;;;${profile.location};;;`,
    'END:VCARD',
  ].join('\r\n')
  const blob = new Blob([card], { type: 'text/vcard' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `${profile.name.replace(/\s+/g, '_')}.vcf`
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
