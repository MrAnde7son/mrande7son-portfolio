import { roles } from '../../lib/career'

/**
 * Full work history: dates in a left column on wide screens, stacked above
 * each role on narrow ones. Server-rendered with no scroll-reveal, because the
 * entries are the content.
 */
export default function Timeline() {
  return (
    <ol className="border-t border-token">
      {roles.map((role) => (
        <li
          key={role.label}
          className="grid gap-x-8 gap-y-2 border-b border-token py-7 sm:grid-cols-[11rem_minmax(0,1fr)]"
        >
          <time dateTime={role.start} className="subtle text-sm sm:pt-0.5">
            {role.period}
          </time>
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h3 className="font-semibold tracking-tight">
                {role.title}
                {role.company && (
                  <span className="muted font-normal">, {role.company}</span>
                )}
              </h3>
              {role.note && (
                <span className="chip chip-accent font-medium">{role.note}</span>
              )}
            </div>
            <p className="muted mt-2 leading-relaxed">{role.summary}</p>
            {role.highlights && (
              <ul className="muted mt-3 list-disc space-y-1.5 pl-5 marker:text-[var(--fg-subtle)]">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
