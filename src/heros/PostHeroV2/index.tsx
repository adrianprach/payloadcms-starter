'use client'

import React, { useEffect } from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'
import { useHeaderTheme } from '@/providers/HeaderTheme'

export const PostHeroV2: React.FC<{
  post: Post
}> = ({ post }) => {
  const { heroImage } = post
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  }, [setHeaderTheme])

  return (
    <section
      className="relative -mt-14 md:-mt-16 min-h-[80vh] md:min-h-screen select-none"
      data-theme="dark"
    >
      <div className="absolute inset-0 z-0">
        {heroImage && typeof heroImage !== 'string' && (
          <Media fill priority imgClassName="h-full w-full object-cover" resource={heroImage} />
        )}
      </div>
    </section>
  )
}
