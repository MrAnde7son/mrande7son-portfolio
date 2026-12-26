import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Container, Section } from 'app/components/container'
import Timeline from 'app/components/Timeline'
import { education, expertise, recognition } from '../../lib/career'
import { person, social } from 'app/site'
import { baseUrl } from 'app/sitemap'
import { ogImageUrl } from 'app/og-url'

const description =
  'Itamar Mizrahi is a cybersecurity founder: co-founder and CEO of Cymptom (acquired by Tenable), former VP Engineering for Tenable One, now building a new company in stealth.'

const ogImage = ogImageUrl('About Itamar Mizrahi', person.tagline)

export const metadata: Metadata = {
  title: 'About',
  description,
  alternates: { canonical: '/about' },
  keywords: [
    'Itamar Mizrahi',
    'Cymptom founder',
    'Tenable',
    'cybersecurity leadership',
    'exposure management',
  ],
  openGraph: {
    title: `About ${person.name}`,
    description,
    type: 'profile',
    url: `${baseUrl}/about`,
    images: [{ url: ogImage, width: 1200, height: 630, alt: `About ${person.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `About ${person.name}`,
    description,
    images: [ogImage],
  },
}

export default function About() {
  return (
    <Container width="page" className="pt-12 pb-20 sm:pt-16">
      <header className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:gap-12">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            About me
          </h1>
          <div className="muted mt-5 max-w-2xl space-y-4 leading-relaxed">
            <p className="text-lg text-[var(--fg)]">
              I’m a cybersecurity founder. I’m co-founder and CEO of a new
              company, currently in stealth.
            </p>
            <p>
              I started in 2011 as a security researcher in the Israel Defense
              Forces, where I founded a cybersecurity department in a classified
              unit. From there I joined the red team at CyberArk.
            </p>
            <p>
              In 2019 I co-founded Cymptom to show security teams the attack
              paths in their networks without running disruptive tests. We went
              from zero to $1M ARR, and Tenable acquired the company in 2022.
            </p>
            <p>
              At Tenable I led product and engineering for Tenable One, from
              pre-launch to $350M ARR, with a team of more than 70 people. I
              finished as VP Growth at the end of 2025.
            </p>
            <p>
              Those years went into helping teams decide what to fix first. These
              days I write mostly about the next problem: getting the fix out
              without breaking anything.
            </p>
          </div>
        </div>
        <Image
          src="/itamar-mizrahi.jpg"
          alt={`Portrait of ${person.name}`}
          width={200}
          height={200}
          className="h-32 w-32 shrink-0 rounded-2xl object-cover object-top sm:h-44 sm:w-44"
          style={{ boxShadow: 'var(--shadow-card-hover)' }}
          priority
        />
      </header>

      <div className="mt-16 space-y-16">
        <Section title="Experience">
          <Timeline />
        </Section>

        <Section title="Expertise">
          <div className="grid gap-4 sm:grid-cols-3">
            {expertise.map((group) => (
              <div key={group.heading} className="surface p-5 sm:p-6">
                <h3 className="font-semibold tracking-tight">{group.heading}</h3>
                <ul className="muted mt-3 space-y-1.5 text-sm">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Education">
          <ul className="grid gap-4 sm:grid-cols-2">
            {education.map((entry) => (
              <li key={entry.degree} className="surface p-5">
                <h3 className="font-semibold tracking-tight">{entry.degree}</h3>
                <p className="muted mt-1.5 text-sm">{entry.institution}</p>
                <p className="subtle mt-1 text-sm">{entry.period}</p>
              </li>
            ))}
          </ul>
        </Section>


        <Section title="Recognition">
          <ul className="border-t border-token">
            {recognition.map((entry) => (
              <li
                key={`${entry.title}-${entry.issuer}`}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-token py-3.5"
              >
                <span>
                  <span className="font-medium">{entry.title}</span>
                  <span className="muted">, {entry.issuer}</span>
                </span>
                <span className="subtle text-sm">{entry.year}</span>
              </li>
            ))}
          </ul>
        </Section>

        <div className="flex flex-wrap items-center gap-3">
          <Link href="/contact" className="btn btn-primary">
            Get in touch
          </Link>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </Container>
  )
}
