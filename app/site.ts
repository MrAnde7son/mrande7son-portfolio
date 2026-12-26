/**
 * Single source of truth for identity, links and headline copy.
 * Everything that renders a name, role or social URL reads from here so the
 * site, its metadata, its feeds and its structured data can never drift apart.
 */

export const person = {
  name: 'Itamar Mizrahi',
  /** Job title on its own — used in structured data and the OG card footer. */
  role: 'Co-founder & CEO',
  /** What I'm doing now, for the hero eyebrow and footer. */
  status: 'Co-founder & CEO · Stealth',
  tagline: 'Cybersecurity founder. Previously Cymptom, acquired by Tenable',
  summary:
    'I build cybersecurity companies. I co-founded Cymptom, sold it to Tenable, and led product and engineering for Tenable One. Now I’m building again, in stealth.',
  location: 'Israel',
  email: 'mizrahi.itamar@gmail.com',
} as const

export const social = {
  linkedin: 'https://www.linkedin.com/in/itamarmizrahi/',
  github: 'https://github.com/MrAnde7son',
  twitter: 'https://x.com/MrAnde7son',
  twitterHandle: '@MrAnde7son',
} as const

/** Facts surfaced in the hero. Each one is backed by lib/career.ts. */
export const highlights = [
  {
    value: '2×',
    label: 'Co-founder & CEO',
    detail: 'Cymptom, now in stealth',
  },
  {
    value: '$350M',
    label: 'ARR reached by Tenable One',
    detail: 'From pre-launch, as VP Engineering',
  },
  {
    value: '70+',
    label: 'People led at Tenable',
    detail: 'Engineering, product, data science',
  },
  {
    value: '15',
    label: 'Years in security',
    detail: 'Since 2011',
  },
] as const
