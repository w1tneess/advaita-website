import { isSafeUrl } from '@/lib/url.ts'
import { PROJECT_IMAGES } from '@/config/projectImages.js'

export default function ProjectTile({ project }) {
  const image = PROJECT_IMAGES[project.slug]
  const rawLink = project.links?.live || project.links?.repository
  const link = isSafeUrl(rawLink) ? rawLink : null
  const category = project.categories?.[0]
  const meta = [category && category[0].toUpperCase() + category.slice(1), project.tools?.slice(0, 3).join(', ')]
    .filter(Boolean)
    .join(' · ')
  const limit = project.limitations?.[0]

  return (
    <article>
      <div className="aspect-[16/10] overflow-hidden rounded-sm border border-line bg-raised">
        {image ? (
          <img src={image.src} width={image.width} height={image.height} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
            <span className="font-display text-[5rem] leading-none text-text-3">{project.title?.[0]}</span>
          </div>
        )}
      </div>
      {meta && <p className="mt-5 text-[14px] text-muted">{meta}</p>}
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
    </article>
  )
}
