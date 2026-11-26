import React from 'react'

import type { Page } from '@/payload-types'

import { HighImpactHero } from '@/heros/HighImpact'
import { LowImpactHero } from '@/heros/LowImpact'
import { MediumImpactHero } from '@/heros/MediumImpact'
import { HighImpactHeroV2 } from './HighImpactV2'
import { HighImpactHeroV3 } from './HighImpactV3'
import { cn } from '@/utilities/ui'

const heroes = {
  highImpact: HighImpactHero,
  lowImpact: LowImpactHero,
  mediumImpact: MediumImpactHero,
  highImpactV2: HighImpactHeroV2,
  highImpactV3: HighImpactHeroV3,
}

export const RenderHero: React.FC<Page['hero']> = (props) => {
  const { type, background, theme } = props || {}
  const Filler = () => <div data-theme={theme} className={cn(background, "-mt-14 h-14 md:-mt-16 md:h-16")}></div>

  if (!type || type === 'none') return <Filler />

  const HeroToRender = heroes[type]

  if (!HeroToRender) return null

  return <section>
    {theme != "none" && !["highImpactV2", "highImpactV3"].includes(type) && <Filler /> }
    <HeroToRender {...props} />
  </section>
}
