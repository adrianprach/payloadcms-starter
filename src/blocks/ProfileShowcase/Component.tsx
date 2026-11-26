import RichText from '@/components/RichText'
import { SocialMediaLinks } from '@/components/SocialMediaLinks'
import { Heading2 } from '@/components/Typography/Heading'
import { ProfileShowcase as Props } from '@/payload-types'
import { cn, getImageProps } from '@/utilities/ui'
import Image from 'next/image'

export default function ProfileShowcase({
  decorationColor,
  ballPosition,
  picture,
  name,
  content,
  position,
  twitter,
  linkedin,
  facebook,
  instagram,
  youtube,
  mastodon
}: Props) {
  const isLeft = ballPosition === 'left'
  const { src, alt } = getImageProps(picture)

  return (
    <section className="w-full bg-background py-12 md:pt-24 md:pb-20 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        {/* Glassmorphism background container */}
        <div className="relative rounded-3xl backdrop-blur-md bg-white/10 border border-white/20 p-8 md:p-12 lg:p-16 lg:pb-0 lg:pt-16">
          {/* Large circular accent positioned at edge */}
          <div
            className={cn(
              `absolute bottom-0 w-96 h-96 my-2 md:w-[550px] md:h-[550px] rounded-full opacity-90 z-0 ${
                isLeft ? '-left-36' : '-right-36'
              }`,
              decorationColor,
              'hidden md:block',
            )}
          />

          {/* Glass blur card layer covering both image and text */}
          <div className="absolute inset-0 rounded-3xl backdrop-blur-xl bg-white/15 border border-white/25 shadow-xl z-5" />

          {/* Content wrapper */}
          <div
            className={`flex flex-col gap-8 md:gap-12 md:flex-row md:items-center relative z-10 ${
              isLeft ? '' : 'md:flex-row-reverse'
            }`}
          >
            <div className="flex flex-shrink-0 justify-center md:w-1/2"></div>
            {/* Left side - Image with circular background */}
            <div className="md:absolute md:bottom-0">
              {/* Profile image - sits in front of the large ball */}
              <div className="relative z-20 flex items-center justify-center">
                <Image
                  src={src}
                  alt={alt}
                  width={600}
                  height={600}
                  className={cn(
                    'max-w-sm md:max-w-lg object-contain drop-shadow-2xl',
                    decorationColor, "rounded-full",
                    "md:bg-transparent md:rounded-none"

                  )}
                />
              </div>
            </div>

            {/* Right side - Content */}
            <div className="flex flex-col gap-6 md:w-1/2">
              {/* Name and title */}
              <div className='text-center md:text-left'>
                <Heading2 className="text-primary">{name}</Heading2>
                <p className={cn('text-xl md:text-2xl font-medium text-primary mt-4')}>{position}</p>
                <SocialMediaLinks props={{ facebook, instagram, twitter, linkedin, youtube, mastodon}} />
              </div>
              <p className="text-base leading-relaxed text-muted-foreground pb-4 md:pb-8">
                {content && <RichText data={content} enableGutter={false} className='leading-8' />}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
