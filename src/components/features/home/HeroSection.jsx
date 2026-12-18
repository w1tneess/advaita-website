import { Link } from 'react-router'
import { isSafeUrl } from '@/lib/url.ts'
import { formatDate, isoDateAttr } from '@/lib/format'

// His own line, with each verb leading to the part of the notebook where it happens.
const VERBS = [
  ['notice', '/about'],
  ['think', '/philosophy'],
  ['build', '/projects'],
  ['photograph', '/photography'],
  ['read', '/philosophy'],
  ['write', '/blog'],
]

const tileClass =
  'group block rounded-[6px] border border-line bg-surface p-5 transition-colors duration-200 hover:border-accent'

function Tile({ label, title, meta, children }) {
  return (
    <>
      <p className="text-[13px] text-text-3">{label}</p>
      <p className="mt-2 font-serif text-[length:var(--text-xl)] leading-snug text-ink">{title}</p>
      {meta}
      {children}
    </>
  )
}

/**
 * First screen: his name, one gloss line, his own words, and the latest note and project.
 * Short on purpose; the rest of the home page carries the detail.
 */
export default function HeroSection({ profile = {}, latestNote = null, latestProject = null }) {
  const [first = 'Advaita', ...rest] = (profile?.name || 'Advaita Chandra').split(' ')
  const last = rest.join(' ') || 'Chandra'

  const projectHref = [latestProject?.links?.live, latestProject?.links?.repository].find(isSafeUrl)
  const projectStatus = latestProject?.status?.replace(/-/g, ' ')
  const projectMeta = projectStatus ? <p className="mt-1 text-[14px] capitalize text-muted">{projectStatus}</p> : null

  return (
    <section aria-labelledby="hero-heading">
      <div className="shell pt-28 pb-16 lg:pt-32 lg:pb-20">
        <p aria-hidden="true" className="mb-2 text-[13px] text-text-3">
          <span className="text-accent">a-</span> not + <span className="text-accent">dvaita</span> two
        </p>
        <h1 id="hero-heading">
          <span className="sr-only">{first} {last}</span>
          <span aria-hidden="true" className="block font-display text-[clamp(3.25rem,2rem+6vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.03em]">
            <span className="group/name inline-block whitespace-nowrap"><span className="inline-block transition-[margin] duration-500 motion-reduce:transition-none group-hover/name:mr-[0.12em]">{first[0]}</span>{first.slice(1)}</span> <em className="font-normal text-muted">{last}</em>
          </span>
        </h1>
        <p className="settle mt-4 text-[14px] text-text-3" style={{ '--settle-delay': '150ms' }}>
          Sanskrit <span className="text-muted">अद्वैत</span>, “not two”
        </p>

        <div className="settle mt-10 max-w-[40rem]" style={{ '--settle-delay': '300ms' }}>
          <p className="text-[length:var(--text-xl)] leading-[1.4]">
            Student and developer from India, somewhere between software, philosophy and history.
            Building small things, keeping the questions open.
          </p>
          <p className="mt-4 text-[length:var(--text-lg)] leading-relaxed text-muted">
            I{' '}
            {VERBS.map(([verb, to], i) => (
              <span key={verb}>
                <Link to={to} className="pen-link inline-block py-1 text-ink hover:text-accent">{verb}</Link>
                {i < VERBS.length - 2 ? ', ' : i === VERBS.length - 2 ? ' and ' : '.'}
              </span>
            ))}
          </p>
        </div>

        {(latestNote || latestProject) && (
          <div className="settle mt-12 grid gap-4 sm:grid-cols-2" style={{ '--settle-delay': '450ms' }}>
            {latestNote && (
              <Link to={`/philosophy/${latestNote.slug}`} className={tileClass}>
                <Tile
                  label="Latest note"
                  title={latestNote.title}
                  meta={latestNote.published_at && (
                    <time className="mt-1 block text-[14px] text-muted" dateTime={isoDateAttr(latestNote.published_at)}>
                      {formatDate(latestNote.published_at)}
                    </time>
                  )}
                />
              </Link>
            )}
            {latestProject && (
              projectHref ? (
                <a href={projectHref} target="_blank" rel="noopener noreferrer" className={tileClass}>
                  <Tile label="Latest project" title={latestProject.title} meta={projectMeta} />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : (
                <Link to="/projects" className={tileClass}>
                  <Tile label="Latest project" title={latestProject.title} meta={projectMeta} />
                </Link>
              )
            )}
          </div>
        )}

        <div className="settle mt-12 grid gap-6 border-t border-line pt-6 text-[15px] leading-snug text-muted sm:grid-cols-2" style={{ '--settle-delay': '600ms' }}>
          <div>
            <p className="mark-label" data-ink="fact">online I’m w1tneess</p>
            <p className="mt-2 max-w-[17rem]">Read it as “witness”. Same person on GitHub and X.</p>
          </div>
          <div>
            <p className="mark-label text-ink">ex duris gloria</p>
            <p className="mt-2">Latin: from hardship, glory.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
