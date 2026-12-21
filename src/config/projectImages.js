const img = (slug, height) => ({ src: `/images/projects/${slug}.webp`, width: 800, height })

export const PROJECT_IMAGES = {
  aperture: img('aperture', 420),
  'osho-documentary-research-document': img('osho-documentary-research-document', 500),
  declutter: img('declutter', 524),
  'w1tos-ui': img('w1tos-ui', 491),
}

export const HOME_HIDDEN_PROJECTS = ['declutter', 'supportadvaita', 'w1tos-ui']
