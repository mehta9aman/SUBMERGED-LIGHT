import { connection } from 'next/server'
import { About } from '@/components/site/about'
import { Approach } from '@/components/site/approach'
import { Collaborate, SiteFooter } from '@/components/site/collaborate'
import { DepthGauge } from '@/components/site/depth-gauge'
import { DiveLog } from '@/components/site/dive-log'
import { Gallery } from '@/components/site/gallery'
import { Hero } from '@/components/site/hero'
import { SiteHeader } from '@/components/site/site-header'
import { Subjects } from '@/components/site/subjects'
import { getSiteData } from '@/lib/storage'

export default async function HomePage() {
  await connection()
  const { hero, photos } = await getSiteData()

  return (
    <>
      <SiteHeader />
      <DepthGauge />
      <main id="main-content" className="water-column md:pr-10">
        <Hero hero={hero} />
        <div aria-hidden="true" className="h-32" />
        <Gallery photos={photos} />
        <Subjects photos={photos} />
        <About />
        <DiveLog />
        <Approach />
        <Collaborate />
        <SiteFooter />
      </main>
    </>
  )
}
