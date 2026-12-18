import { Link } from 'react-router'
import { ProjectTile } from '@/components/features/projects'
import PenStroke from '@/components/features/ink/PenStroke.jsx'

/** Published projects as a screenshot grid; each card lists what the project can't do. */
export default function SelectedProjectsSection({ projects = [] }) {
  if (!projects.length) return null

  return (
    <section className="shell relative [overflow-x:clip] py-20 lg:py-28 border-t border-line" id="projects" aria-labelledby="work-heading">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 z-0 select-none whitespace-nowrap text-center font-display leading-none"
        style={{ fontSize: 'clamp(5rem, 18vw, 15rem)', color: 'color-mix(in srgb, var(--color-accent) 6%, transparent)' }}
      >
        Witness
      </span>
      <div className="folio relative z-10 mb-14 lg:mb-20" data-reveal>
        <div className="folio-margin">
          <h2 id="work-heading" className="text-[length:var(--text-2xl)] tracking-[-0.03em]">Projects</h2>
          <PenStroke seed={1} className="mt-1" />
        </div>
        <div className="folio-body flex flex-wrap items-baseline justify-between gap-4">
          <p className="max-w-xl text-[length:var(--text-lg)] leading-snug text-muted">
            Each project lists what it can’t do next to what it can.
          </p>
          <Link to="/projects" className="pen-link text-[15px] text-ink">All projects</Link>
        </div>
      </div>

      <div className="relative z-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:items-start lg:[&>*:nth-child(3n+2)]:mt-12">
        {projects.map((project, index) => (
          <ProjectTile key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
