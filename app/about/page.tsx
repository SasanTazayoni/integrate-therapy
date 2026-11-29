import { buildMetadata } from '@/lib/metadata'
import Image from 'next/image'
import AboutIntro from '@/components/AboutIntro'
import TrainingSection from '@/components/TrainingSection'
import MoreAboutMe from '@/components/MoreAboutMe'

export const metadata = buildMetadata({
  title: 'About Simon Burgess, Psychotherapist',
  description:
    'Meet Simon Burgess, an integrative psychotherapist with over ten years of experience helping adults in Hammersmith, West London and online.',
  path: '/about',
})

export default function About() {
  return (
    <main>
      <AboutIntro />
      <TrainingSection />
      <div className="training__image" aria-hidden="true">
        <Image
          src="/images/trainingxlarge.webp"
          alt=""
          fill
          style={{ objectFit: 'cover' }}
          sizes="100vw"
        />
      </div>
      <MoreAboutMe />
    </main>
  )
}
