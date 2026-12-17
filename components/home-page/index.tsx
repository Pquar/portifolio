import { Hero } from '~/components/landing/hero'
import { Stats } from '~/components/landing/stats'
import { Solutions } from '~/components/landing/solutions'
import { Process } from '~/components/landing/process'
import { Pricing } from '~/components/landing/pricing'
import { CtaFinal } from '~/components/landing/cta-final'

export function Home() {
  return (
    <div>
      <Hero />
      <Stats />
      <Solutions />
      <Process />
      <Pricing />
      <CtaFinal />
    </div>
  )
}
