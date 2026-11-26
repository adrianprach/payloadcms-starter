import Icon from '@/components/Icon'
import RichText from '@/components/RichText'
import type { ImageWithOverlayAndContentBlock as ImageWithOverlayAndContentBlockProps } from '@/payload-types'
import { getImageProps } from '@/utilities/ui'
import Image from 'next/image'
import * as React from 'react'

type Props = ImageWithOverlayAndContentBlockProps & {
  className?: string
}

export const ImageWithOverlayAndContentBlock: React.FC<Props> = ({
  image,
  checklist,
  sectionLabel,
  sectionTitle,
  content,
  className,
}) => {
  const { src: imageSrc, alt: imageAlt } = getImageProps(image)

  return (
    <section className={`w-full bg-background ${className ?? ''}`}>
      <div className="items-center mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 w-[80vw] justify-center">
        {/* Left: Image with overlay checklist */}
        <div className="relative w-full lg:max-w-[420px] col-span-1">
          <div className="aspect-[1.1/1.1] lg:aspect-[1.1/1.9] w-full rounded-md overflow-hidden">
            {imageSrc && (
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 520px"
                priority
              />
            )}
          </div>
          {/* Checklist Overlay */}
          {checklist && checklist.length > 0 && (
            <div className="absolute top-10 -left-10 bg-primary px-8 py-6 shadow-lg flex flex-col gap-4 max-w-[200px] xl:max-w-[320px]">
              {checklist.map((itemObj, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <Icon
                    name="check"
                    className="w-7 h-7 text-primary-foreground shrink-0 mt-1"
                  />
                  <span className="text-lg font-medium text-primary-foreground">
                    {itemObj.item}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Right: Text content */}
        <div className="col-span-1 xl:col-span-2 flex-col items-start text-sm text-muted mt-20">
          {sectionLabel && (
            <div className="mb-2">
              <span className="block text-primary-foreground font-light text-xl border-b-4 border-primary pb-1 w-fit">
                {sectionLabel}
              </span>
            </div>
          )}
          {sectionTitle && (
            <h2 className="text-md md:text-5xl font-extrabold text-foreground mb-4 leading-tight">
              {sectionTitle}
            </h2>
          )}
          {content && (
            <div className="mb-8 text-foreground w-full">
              <RichText data={content} enableGutter={false} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ImageWithOverlayAndContentBlock
