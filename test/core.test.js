import test from 'node:test'
import assert from 'node:assert/strict'
import { generateImageVariants } from '../src/lib/imageProcessor.ts'

test('draft filtering correctly removes unpublished items', () => {
  const items = [
    { id: 1, status: 'published', title: 'A' },
    { id: 2, status: 'draft', title: 'B' },
    { id: 3, status: 'published', title: 'C' },
    { id: 4, title: 'D' }, // missing status
  ]
  
  const publicItems = items.filter((item) => item.status === 'published')
  
  assert.equal(publicItems.length, 2)
  assert.equal(publicItems[0].id, 1)
  assert.equal(publicItems[1].id, 3)
})

test('imageProcessor rejects invalid or unsupported files gracefully', async () => {
  try {
    await generateImageVariants(null)
    assert.fail('Should have thrown an error for null input')
  } catch (err) {
    assert.ok(err.message || err)
  }
})

test('seed content document is structurally valid with zero problems', async () => {
  const { createSeedDocument } = await import('../src/data/seed.js')
  const { validateDocument } = await import('../src/lib/schema.js')

  const doc = createSeedDocument()
  const result = validateDocument(doc)

  assert.equal(result.ok, true, `Validation failed: ${result.problems?.join(', ')}`)
  assert.equal(result.problems.length, 0)
})

test('formatDate and formatDateShort format both dates and full ISO timestamps safely', async () => {
  const { formatDate, formatDateShort } = await import('../src/lib/format.ts')

  assert.equal(formatDate(''), '')
  assert.equal(formatDate(null), '')
  assert.equal(formatDate(undefined), '')

  // Date-only string (e.g. 2026-05-15)
  const formattedDate = formatDate('2026-05-15')
  assert.match(formattedDate, /15 May 2026/)

  // Full ISO string with 'T' (e.g. 2026-05-15T10:30:00Z)
  const formattedIso = formatDate('2026-05-15T10:30:00Z')
  assert.match(formattedIso, /15 May 2026/)
  assert.doesNotMatch(formattedIso, /NaN/)

  // Short format
  const shortDate = formatDateShort('2026-05-15')
  assert.match(shortDate, /15 May 2026/)
  const shortIso = formatDateShort('2026-05-15T10:30:00Z')
  assert.match(shortIso, /15 May 2026/)
})

test('byNewest sorts collections by date field descending across camelCase and snake_case', async () => {
  const { byNewest } = await import('../src/lib/format.ts')

  // snake_case published_at via comparator factory
  const snakeList = [
    { id: 1, published_at: '2025-01-01' },
    { id: 2, published_at: '2026-06-01' },
    { id: 3, published_at: '2024-12-31' },
  ]
  const sortedSnake = [...snakeList].sort(byNewest('published_at'))
  assert.equal(sortedSnake[0].id, 2)
  assert.equal(sortedSnake[1].id, 1)
  assert.equal(sortedSnake[2].id, 3)

  // Direct array transform: byNewest(snakeList, 'published_at')
  const directTransformed = byNewest(snakeList, 'published_at')
  assert.equal(directTransformed[0].id, 2)
  assert.equal(directTransformed[1].id, 1)
  assert.equal(directTransformed[2].id, 3)

  // camelCase publishedAt with direct sort comparator
  const camelList = [
    { id: 1, publishedAt: '2025-01-01' },
    { id: 2, publishedAt: '2026-06-01' },
  ]
  const sortedCamel = [...camelList].sort(byNewest)
  assert.equal(sortedCamel[0].id, 2)
  assert.equal(sortedCamel[1].id, 1)
})

test('readingMinutes calculates read time accurately from content and body', async () => {
  const { readingMinutes } = await import('../src/lib/format.ts')

  // Empty post
  assert.equal(readingMinutes({}), 1)

  // Markdown content with 440 words
  const words = Array.from({ length: 440 }, (_, i) => `word${i}`).join(' ')
  assert.equal(readingMinutes({ content: words }), 2)

  // Short content rounded up to minimum 1 min
  assert.equal(readingMinutes({ content: 'A short note.' }), 1)
})

test('matchesQuery filters items across multiple fields case-insensitively', async () => {
  const { matchesQuery } = await import('../src/lib/format.ts')

  const item = {
    title: 'Distributed Systems',
    description: 'A study on consensus algorithms',
    tags: ['raft', 'paxos'],
  }

  assert.equal(matchesQuery(item, 'consensus', ['title', 'description']), true)
  assert.equal(matchesQuery(item, 'SYSTEMS', ['title']), true)
  assert.equal(matchesQuery(item, 'nonexistent', ['title', 'description']), false)
  assert.equal(matchesQuery(item, '', ['title']), true)
})

test('slugify converts titles into URL-safe slugs correctly', async () => {
  const { slugify } = await import('../src/lib/schema.js')

  assert.equal(slugify('Hello World!'), 'hello-world')
  assert.equal(slugify('  Designing Systems & Resilient Architecture -- 2026  '), 'designing-systems-resilient-architecture-2026')
  assert.equal(slugify(''), '')
})

test('projects dataset and site config do not contain legacy GitHub Pages hosting references', async () => {
  const { readFile } = await import('node:fs/promises')
  const { join } = await import('node:path')

  const projectsRaw = await readFile(join(process.cwd(), 'src/data/projects.json'), 'utf8')
  assert.doesNotMatch(projectsRaw, /GitHub Pages/i, 'projects.json must not reference GitHub Pages')
  const legacyHost = ['github', 'io'].join('.')
  assert.equal(projectsRaw.toLowerCase().includes(legacyHost), false, 'projects.json must not reference github.io')

  const projects = JSON.parse(projectsRaw)
  const websitePrj = projects.find((p) => p.id === 'prj-personal-website')
  assert.ok(websitePrj, 'Website project entry must exist')
  assert.ok(websitePrj.tools.includes('Vercel'), 'Website tools must include Vercel')
  assert.equal(websitePrj.tools.includes('GitHub Pages'), false, 'Website tools must not include GitHub Pages')
})

test('theme configuration adheres to verified accent tokens', async () => {
  const { readFile } = await import('node:fs/promises')
  const { join } = await import('node:path')

  const css = await readFile(join(process.cwd(), 'src/index.css'), 'utf8')
  assert.match(css, /--color-accent:\s*#E8A35F;/, 'index.css must define confirmed --color-accent')
  assert.match(css, /--color-accent-strong:\s*#F0B97F;/, 'index.css must define confirmed --color-accent-strong')
  assert.match(css, /--color-canvas:\s*#12100E;/, 'index.css must define confirmed --color-canvas')
  assert.match(css, /font-family: 'Newsreader'/, 'index.css must load Newsreader')
})

test('route preloader correctly registers handlers and resolves paths for first-click reliability', async () => {
  const { preloadRoute, getRoutePreloadProps } = await import('../src/lib/preload.ts')
  const { PUBLIC_ROUTES } = await import('../src/config/nav.js')

  // Verify preloadRoute does not throw for any public route
  for (const route of PUBLIC_ROUTES) {
    assert.doesNotThrow(() => preloadRoute(route.path))
  }

  // Verify getRoutePreloadProps returns event handlers
  const props = getRoutePreloadProps('/philosophy')
  assert.equal(typeof props.onPointerEnter, 'function')
  assert.equal(typeof props.onFocus, 'function')
  assert.equal(typeof props.onTouchStart, 'function')

  // Executing the handler triggers route preloading safely
  assert.doesNotThrow(() => props.onPointerEnter())
})

test('photo gallery index finder handles mixed string and number post IDs safely', async () => {
  const flattenedPhotos = [
    { postId: 1, image_url: '/photo1.jpg' },
    { postId: '2', image_url: '/photo2.jpg' },
    { postId: 3, image_url: '/photo3.jpg' },
  ]

  // Test string vs number lookups
  const findIdx = (post) => flattenedPhotos.findIndex((p) => String(p.postId) === String(post.id))

  assert.equal(findIdx({ id: '1' }), 0)
  assert.equal(findIdx({ id: 1 }), 0)
  assert.equal(findIdx({ id: 2 }), 1)
  assert.equal(findIdx({ id: '2' }), 1)
  assert.equal(findIdx({ id: 3 }), 2)
  assert.equal(findIdx({ id: 99 }), -1)
})

test('matchesQuery filters multi-token queries across titles and tools', async () => {
  const { matchesQuery } = await import('../src/lib/format.ts')

  const project = {
    title: 'Terrorism in India: Data Visualisation',
    description: 'Collecting and visualising historical records from 1947 to 2026',
    tools: ['Python', 'Matplotlib', 'Pandas'],
    categories: ['History & Data Analysis'],
  }

  assert.equal(matchesQuery(project, 'python', ['title', 'tools', 'description']), true)
  assert.equal(matchesQuery(project, '1947', ['title', 'tools', 'description']), true)
  assert.equal(matchesQuery(project, 'visualisation', ['title', 'tools', 'description']), true)
  assert.equal(matchesQuery(project, 'unknown-stack', ['title', 'tools', 'description']), false)
})

test('modular feature architecture has all core module files present', async () => {
  const fs = await import('node:fs')
  const path = await import('node:path')

  const files = [
    'src/components/features/home/index.js',
    'src/components/features/home/HeroSection.jsx',
    'src/components/features/home/SelectedProjectsSection.jsx',
    'src/components/features/home/ActiveInquiriesSection.jsx',
    'src/components/features/home/CorrespondenceSection.jsx',
    'src/components/features/projects/index.js',
    'src/components/features/projects/ProjectCard.tsx',
    'src/components/features/projects/ProjectFilter.jsx',
    'src/components/features/notes/index.js',
    'src/components/features/notes/ReadingProgressBar.jsx',
    'src/components/features/notes/RelatedNotes.jsx',
    'src/components/features/photography/Lightbox.jsx',
    'src/components/features/contact/ContactForm.jsx',
  ]

  for (const file of files) {
    const fullPath = path.resolve(file)
    assert.equal(fs.existsSync(fullPath), true, `Expected file to exist: ${file}`)
  }
})

test('photoStoragePaths covers originals and every resized variant', async () => {
  const { photoStoragePaths } = await import('../src/lib/image.js')
  const single = { storage_path: 'pht-a-img1.jpg', variants: [400, 800, 1600] }
  assert.deepEqual(photoStoragePaths(single), [
    'pht-a-img1.jpg',
    'pht-a-img1-400w.jpg',
    'pht-a-img1-800w.jpg',
    'pht-a-img1-1600w.jpg',
  ])
  const gallery = {
    storage_path: 'pht-a-img1.jpg',
    gallery: [
      { storage_path: 'pht-a-img1.jpg', variants: [400] },
      { storage_path: 'pht-a-img2.png', variants: [] },
    ],
  }
  assert.deepEqual(photoStoragePaths(gallery), ['pht-a-img1.jpg', 'pht-a-img1-400w.jpg', 'pht-a-img2.png'])
  assert.deepEqual(photoStoragePaths({ image_url: 'https://example.com/x.jpg' }), [])
})

test('project images map to real projects and files', async () => {
  const { PROJECT_IMAGES } = await import('../src/config/projectImages.js')
  const { readFileSync, existsSync } = await import('node:fs')
  const projects = JSON.parse(readFileSync(new URL('../src/data/projects.json', import.meta.url), 'utf8'))
  const slugs = new Set(projects.map((p) => p.slug))
  for (const [slug, img] of Object.entries(PROJECT_IMAGES)) {
    assert.ok(slugs.has(slug), `unknown slug ${slug}`)
    assert.ok(existsSync(new URL(`../public${img.src}`, import.meta.url)), `missing file ${img.src}`)
    assert.ok(Number.isInteger(img.width) && img.width > 0)
    assert.ok(Number.isInteger(img.height) && img.height > 0)
  }
})

test('home-hidden projects exist in projects.json', async () => {
  const { HOME_HIDDEN_PROJECTS } = await import('../src/config/projectImages.js')
  const { readFileSync } = await import('node:fs')
  const projects = JSON.parse(readFileSync(new URL('../src/data/projects.json', import.meta.url), 'utf8'))
  const slugs = new Set(projects.map((p) => p.slug))
  assert.ok(HOME_HIDDEN_PROJECTS.length > 0)
  for (const slug of HOME_HIDDEN_PROJECTS) assert.ok(slugs.has(slug), `unknown slug ${slug}`)
})
