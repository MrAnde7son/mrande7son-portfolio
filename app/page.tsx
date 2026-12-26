import Link from 'next/link'
import Image from 'next/image'
import ProjectsGrid from 'app/components/ProjectsGrid'
import Patents from 'app/components/Patents'
import { Container, Section } from 'app/components/container'
import { highlights, person, social } from 'app/site'
import { roles } from '../lib/career'
import { posts } from '../lib/writing'

/** Roles before Cymptom, listed under the three main cards. */
const earlierRoles = roles.filter((role) => role.start < '2019')

const work = [
  {
    name: 'Stealth',
    role: 'Co-founder & CEO',
    period: '2026 — Present',
    body: 'A new cybersecurity company. More when we launch.',
  },
  {
    name: 'Tenable One',
    role: 'VP Engineering, then VP Growth',
    period: '2022 — 2025',
    body: 'Led product and engineering for Tenable’s exposure management platform, starting before its launch. Built and managed a global team of 70+.',
  },
  {
    name: 'Cymptom',
    role: 'Co-founder & CEO',
    period: '2019 — 2022',
    body: 'Attack path analysis built on graph analytics. Raised a $3M seed, reached $1M ARR through founder-led sales, and was acquired by Tenable.',
  },
]

export default function Page() {
  return (
    <>
      <Hero />

      <Container width="wide" className="space-y-16 pt-4 pb-20 sm:space-y-20">
        <Section
          id="work"
          title="Work"
          action={
            <Link href="/about" className="accent text-sm font-medium hover:underline">
              More detail →
            </Link>
          }
        >
          <ul className="grid gap-4 md:grid-cols-3">
            {work.map((item) => (
              <li key={item.name} className="surface p-5 sm:p-6">
                <p className="subtle text-sm">{item.period}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">
                  {item.name}
                </h3>
                <p className="mt-0.5 text-sm font-medium">{item.role}</p>
                <p className="muted mt-3 text-sm leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>

          <ol className="mt-8 border-t border-token">
            {earlierRoles.map((role) => (
              <li
                key={role.label}
                className="grid gap-x-8 gap-y-1 border-b border-token py-5 sm:grid-cols-[11rem_minmax(0,1fr)]"
              >
                <time dateTime={role.start} className="subtle text-sm sm:pt-0.5">
                  {role.period}
                </time>
                <div>
                  <h3 className="font-semibold tracking-tight">
                    {role.title}
                    <span className="muted font-normal">, {role.company}</span>
                  </h3>
                  <p className="muted mt-1 text-sm leading-relaxed">
                    {role.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="writing"
          title="Writing"
          description="I post on LinkedIn about patching, security leadership and building companies."
          action={
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="accent text-sm font-medium hover:underline"
            >
              Follow on LinkedIn →
            </a>
          }
        >
          <ul className="border-t border-token">
            {posts.map((post) => (
              <li key={post.href} className="border-b border-token">
                <a
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-x-8 gap-y-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <span className="font-medium transition-colors group-hover:text-[var(--accent)]">
                    {post.title}
                  </span>
                  <time dateTime={post.date} className="subtle shrink-0 text-sm">
                    {post.displayDate}
                  </time>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Open source">
          <ProjectsGrid />
        </Section>

        <Section id="patents" title="Patent">
          <Patents />
        </Section>
      </Container>
    </>
  )
}

function Hero() {
  return (
    <Container width="wide" as="section" className="pt-12 pb-14 sm:pt-16 sm:pb-16">
      <div className="flex flex-col-reverse items-start gap-8 md:flex-row md:items-center md:gap-12">
        <div className="min-w-0 flex-1">
          <p className="accent mb-3 text-sm font-medium">
            {person.status}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {person.name}
          </h1>
          {/* No text-balance here: it is meant for headings, and on a
              multi-line paragraph it forces an unnecessarily narrow column. */}
          <p className="muted mt-5 max-w-2xl text-lg leading-relaxed">
            {person.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn btn-primary">
              Get in touch
            </Link>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="shrink-0">
          <Image
            src="/itamar-mizrahi.jpg"
            alt={`Portrait of ${person.name}`}
            width={200}
            height={200}
            className="h-32 w-32 rounded-2xl object-cover object-top sm:h-40 sm:w-40 md:h-48 md:w-48"
            style={{ boxShadow: 'var(--shadow-card-hover)' }}
            priority
          />
        </div>
      </div>

      <dl className="mt-12 grid gap-4 sm:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.label} className="surface-subtle p-4">
            <dt className="sr-only">{item.label}</dt>
            <dd>
              <span className="block text-2xl font-semibold tracking-tight">
                {item.value}
              </span>
              <span className="mt-1 block text-sm leading-snug font-medium">
                {item.label}
              </span>
              <span className="subtle mt-0.5 block text-xs">{item.detail}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Container>
  )
}
