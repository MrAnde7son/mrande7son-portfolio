/**
 * Career and education history.
 *
 * The home page timeline and the about page both read from here, so the two
 * can no longer drift apart the way duplicated copies did.
 */

export interface Role {
  /** Compact label used by the timeline, e.g. "VP Engineering @ Tenable". */
  label: string
  title: string
  /** Omitted while a company is unannounced; do not name it here until launch. */
  company?: string
  /** Human-readable range shown to the reader. */
  period: string
  /** Machine-readable range for <time dateTime>, ISO 8601. */
  start: string
  end?: string
  summary: string
  highlights?: string[]
  note?: string
}

export const roles: Role[] = [
  {
    label: 'Co-founder & CEO, stealth',
    title: 'Co-founder & CEO',
    period: 'Oct 2026 — Present',
    start: '2026-10',
    note: 'Stealth',
    summary: 'Building a new cybersecurity company, currently in stealth.',
  },
  {
    label: 'VP Growth @ Tenable',
    title: 'VP Growth',
    company: 'Tenable',
    period: 'Jul 2025 — Dec 2025',
    start: '2025-07',
    end: '2025-12',
    summary:
      'Growth for the Tenable One exposure management platform: pricing, packaging and adoption.',
  },
  {
    label: 'VP Engineering @ Tenable',
    title: 'VP Engineering',
    company: 'Tenable',
    period: 'Feb 2022 — Jul 2025',
    start: '2022-02',
    end: '2025-07',
    summary:
      'Led product and engineering for Tenable One, Tenable’s exposure management platform.',
    highlights: [
      'Took the platform from pre-launch to $350M ARR',
      'Built and managed a global team of 70+ across engineering, product and data science',
      'Integrated Cymptom’s technology as a core component of the platform',
    ],
  },
  {
    label: 'Co-founder & CEO @ Cymptom',
    title: 'Co-founder & CEO',
    company: 'Cymptom',
    period: 'Mar 2019 — Feb 2022',
    start: '2019-03',
    end: '2022-02',
    note: 'Acquired by Tenable',
    summary:
      'Cymptom mapped the attack paths in an organization’s network using graph analytics instead of disruptive tests, so teams could close them.',
    highlights: [
      'Raised a $3M seed round',
      'Went from zero to $1M ARR through founder-led sales',
      'Acquired by Tenable in February 2022',
    ],
  },
  {
    label: 'Instructor @ John Bryce',
    title: 'Cybersecurity Instructor',
    company: 'John Bryce',
    period: 'Aug 2017 — Jan 2020',
    start: '2017-08',
    end: '2020-01',
    summary: 'Taught SOC analyst courses, part-time.',
  },
  {
    label: 'Red Teamer @ CyberArk',
    title: 'Red Teamer',
    company: 'CyberArk',
    period: 'Oct 2015 — Jul 2017',
    start: '2015-10',
    end: '2017-07',
    summary:
      'Red team engagements against enterprise networks, with a focus on Active Directory and Kerberos.',
  },
  {
    label: 'Security Researcher @ IDF',
    title: 'Security Researcher',
    company: 'Israel Defense Forces',
    period: 'Dec 2011 — Sep 2015',
    start: '2011-12',
    end: '2015-09',
    summary:
      'Founded a cybersecurity department in a classified unit. Worked on incident response, reverse engineering and memory analysis.',
  },
]

export interface Education {
  degree: string
  institution: string
  period: string
}

export const education: Education[] = [
  {
    degree: 'B.Sc. Computer Science',
    institution: 'The College of Management — Academic Studies',
    period: '2015 — 2018',
  },
  {
    degree: 'Robotics Technology',
    institution: 'ORT Colleges',
    period: '2009 — 2011',
  },
]

export interface Recognition {
  title: string
  issuer: string
  year: string
}

export const recognition: Recognition[] = [
  { title: 'Excellence Award', issuer: 'The College of Management', year: '2017, 2018' },
  { title: 'Neo4j Certified Professional', issuer: 'Neo4j', year: '2017' },
  { title: 'Excellence Award', issuer: 'Israel Defense Forces', year: '2014' },
  { title: 'First place', issuer: 'RoboCup Junior Israel', year: '2011' },
]

export const expertise = [
  {
    heading: 'Security',
    items: [
      'Exposure management',
      'Attack path analysis',
      'Patching and remediation',
      'Active Directory and red teaming',
      'Incident response',
    ],
  },
  {
    heading: 'Company building',
    items: [
      'Founder-led sales',
      'Go-to-market strategy',
      'Pricing and packaging',
      'Product and engineering leadership',
      'Post-acquisition integration',
    ],
  },
  {
    heading: 'Technical',
    items: [
      'Python, PowerShell, C#',
      'Graph databases (Neo4j)',
      'Windows internals',
      'Reverse engineering',
      'Malware and memory analysis',
    ],
  },
]
