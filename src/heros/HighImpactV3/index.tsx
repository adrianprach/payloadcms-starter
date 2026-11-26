'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Autoplay from 'embla-carousel-autoplay'

import { useHeaderTheme } from '@/providers/HeaderTheme'
import type { Page } from '@/payload-types'

import { Media } from '@/components/Media'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel'
import { cn } from '@/utilities/ui'

type HeroBanner = NonNullable<Page['hero']['banners']>[number]

export const HighImpactHeroV3: React.FC<Page['hero']> = ({ banners }) => {
  const { setHeaderTheme } = useHeaderTheme()
  const [mainApi, setMainApi] = useState<CarouselApi>()
  const [thumbApi, setThumbApi] = useState<CarouselApi>()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const autoplay = useRef(Autoplay({ delay: 5000 }))

  const slides = Array.isArray(banners) ? banners : []

  useEffect(() => {
    setHeaderTheme('dark')
  })

  const onThumbClick = useCallback(
    (index: number) => {
      if (!mainApi || !thumbApi) return
      mainApi.scrollTo(index)
    },
    [mainApi, thumbApi],
  )

  const onSelect = useCallback(() => {
    if (!mainApi) return
    const index = mainApi.selectedScrollSnap()
    setSelectedIndex(index)
    thumbApi?.scrollTo(index)
  }, [mainApi, thumbApi])

  useEffect(() => {
    if (!mainApi) return
    onSelect()
    mainApi.on('select', onSelect)
    mainApi.on('reInit', onSelect)
    return () => {
      mainApi.off('select', onSelect)
      mainApi.off('reInit', onSelect)
    }
  }, [mainApi, onSelect])

  if (slides.length === 0) return null

  return (
    <section
      id="home"
      className="relative -mt-14 w-full md:-mt-16"
      data-theme="dark"
    >
      <div className="group relative w-full">
        <Carousel
          setApi={setMainApi}
          plugins={[autoplay.current]}
          className="w-full"
          opts={{ loop: slides.length > 1 }}
        >
          <CarouselContent>
            {slides.map((banner, index) => (
              <CarouselItem key={banner.id ?? index}>
                <BannerSlide banner={banner} priority={index === 0} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {slides.length > 1 && (
          <div className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-black/60 to-transparent p-2 sm:p-4">
            <div className="relative mx-auto w-full max-w-[240px] sm:max-w-md">
              <Carousel
                setApi={setThumbApi}
                opts={{
                  containScroll: 'keepSnaps',
                  dragFree: true,
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-1 flex-row sm:-ml-2">
                  {slides.map((banner, index) => (
                    <CarouselItem
                      key={banner.id ?? index}
                      className="basis-auto cursor-pointer pl-1 sm:pl-2"
                      onClick={() => onThumbClick(index)}
                    >
                      <Thumbnail
                        banner={banner}
                        isSelected={index === selectedIndex}
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function BannerSlide({
  banner,
  priority,
}: {
  banner: HeroBanner
  priority?: boolean
}) {
  const { media } = banner

  return (
    <div className="relative w-full bg-black">
      {media && typeof media === 'object' && (
        <Media
          className="block w-full"
          imgClassName="h-auto w-full object-contain"
          pictureClassName="block w-full"
          priority={priority}
          resource={media}
          size="100vw"
        />
      )}
    </div>
  )
}

function Thumbnail({
  banner,
  isSelected,
}: {
  banner: HeroBanner
  isSelected: boolean
}) {
  const { media } = banner

  return (
    <div
      className={cn(
        'relative size-10 shrink-0 overflow-hidden rounded-sm border transition-all duration-300 sm:size-14 sm:rounded-md sm:border-2',
        isSelected
          ? 'border-white opacity-100 ring-1 ring-black/20 sm:ring-2'
          : 'border-white/40 opacity-50 hover:opacity-80',
      )}
    >
      {media && typeof media === 'object' && (
        <Media fill imgClassName="object-contain" resource={media} />
      )}
    </div>
  )
}
