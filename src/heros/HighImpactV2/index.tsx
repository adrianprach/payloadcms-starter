'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const HighImpactHeroV2: React.FC<Page['hero']> = ({ links, media, richText }) => {
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  })

  return (
    <section
      id="home"
      className="relative -mt-14 md:-mt-16 min-h-screen flex items-center"
      data-theme="dark"
    >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        {media && typeof media === 'object' && (
          <Media fill imgClassName="w-full h-full object-cover" priority resource={media} />
        )}
        <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-8xl px-8 xl:px-[10vw] py-20">
        <div className="max-w-5xl">
          {richText && (
            <RichText
              className="mb-8 [&_p]:text-xl md:[&_p]:text-2xl [&_p]:text-gray-200"
              data={richText}
              enableGutter={false}
            />
          )}
          {Array.isArray(links) && links.length > 0 && (
            <div className="flex flex-col sm:flex-row gap-4">
              {links.map(({ link }, i) => {
                const isPrimary = i === 0
                return (
                  <CMSLink
                    key={i}
                    {...link}
                    className={
                      isPrimary
                        ? 'inline-flex items-center justify-center px-8 py-4 bg-red-600 hover:bg-primary/90 text-primary-foreground rounded-full transition-colors'
                        : 'inline-flex items-center justify-center px-8 py-4 bg-background/10 backdrop-blur-xs hover:bg-background/20 text-foreground border border-border rounded-full transition-colors'
                    }
                    appearance="inline"
                  />
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
