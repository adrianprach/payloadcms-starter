import React from 'react'

import type { Post } from '@/payload-types'

import { PostHeroV1 } from '@/heros/PostHeroV1'
import { PostHeroV2 } from '@/heros/PostHeroV2'

const postHeroes = {
  postHeroV1: PostHeroV1,
  postHeroV2: PostHeroV2,
} as const

export const RenderPostHero: React.FC<{
  post: Post
}> = ({ post }) => {
  const heroType = post.heroType ?? 'postHeroV1'
  const HeroToRender = postHeroes[heroType as keyof typeof postHeroes] ?? PostHeroV1

  return <HeroToRender post={post} />
}
