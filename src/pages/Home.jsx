import { useContent } from '@/lib/content.jsx'
import Seo from '@/components/meta/Seo.jsx'
import { PUBLIC_ROUTES } from '@/config/nav.js'
import {
  HeroSection,
  SelectedProjectsSection,
  ActiveInquiriesSection,
} from '@/components/features/home'
import NotesSection from '@/components/features/home/NotesSection.jsx'
import RuleSection from '@/components/features/home/RuleSection.jsx'

const ROUTE = PUBLIC_ROUTES.find((route) => route.key === 'home')

export default function Home() {
  const { publicProjects = [], philosophy, publicNotes, profile } = useContent()
  // Featured first, then site order (projects carry no dates).
  const orderedProjects = [...publicProjects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
  const latestProject = orderedProjects[0]

  return (
    <>
      <Seo title={ROUTE.title} description={ROUTE.description} path="/" />
      <HeroSection profile={profile} latestNote={publicNotes?.[0]} latestProject={latestProject} />
      <RuleSection profile={profile} />
      <NotesSection notes={publicNotes} thinkers={philosophy?.thinkers} />
      <SelectedProjectsSection projects={orderedProjects} />
      <ActiveInquiriesSection philosophy={philosophy} />
    </>
  )
}
