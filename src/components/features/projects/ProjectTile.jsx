import { isSafeUrl } from '@/lib/url.ts'
import { PROJECT_IMAGES } from '@/config/projectImages.js'

const GLOW = 'radial-gradient(120% 70% at 0% 0%, color-mix(in srgb, var(--color-accent) 18%, transparent), transparent 60%), var(--color-surface)'

export default function ProjectTile({ project, index = 0 }) {
  const image = PROJECT_IMAGES[project.slug]
  const rawLink = project.links?.live || project.links?.repository
  const link = isSafeUrl(rawLink) ? rawLink : null
  const category = project.categories?.[0]
  const meta = [category && category[0].toUpperCase() + category.slice(1), project.tools?.slice(0, 3).join(', ')]
    .filter(Boolean)
    .join(' · ')
  const limit = project.limitations?.[0]

  return (
    // data-reveal animates `transform` on the article, so the hover lift lives on the inner card (`translate`).
    <article data-reveal style={{ '--i': index }}>
      <div
        className="group/card overflow-hidden rounded-[14px] bg-surface p-5 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.55)] transition-[translate,box-shadow] duration-300 h-full lg:h-auto has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent hover:translate-y-[-6px] hover:shadow-[0_36px_60px_-24px_rgb(0_0_0/0.6)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        style={{ background: GLOW }}
      >
        <div className="-mx-5 -mt-5 aspect-[16/10] overflow-hidden bg-raised [mask-image:linear-gradient(#000_65%,transparent)]">
          {image ? (
            <img
              src={image.src}
              width={image.width}
              height={image.height}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-left-top transition-[scale] duration-500 group-hover/card:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
              <span className="font-display text-[5rem] leading-none text-text-3">{project.title?.[0]?.toUpperCase()}</span>
            </div>
          )}
        </div>
        <p aria-hidden="true" className="mt-5 text-[13px] text-text-3">{String(index + 1).padStart(2, '0')}</p>
        {meta && <p className="mt-2 text-[14px] text-muted">{meta}</p>}
        <h3 className="mt-2 font-display text-[length:var(--text-2xl)] leading-tight">
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              {project.title}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ) : (
            project.title
          )}
        </h3>
        {project.summary && <p className="mt-3 text-[17px] leading-relaxed text-muted">{project.summary}</p>}
        {limit && (
          <p data-ink="limitation" className="mt-4 border-l border-dashed border-limitation/60 pl-3 text-[14px] leading-relaxed text-text-3">
            {limit}
          </p>
        )}
      </div>
    </article>
  )
}
