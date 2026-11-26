'use client'
import RichText from '@/components/RichText'
import type { ImageWithDualContentBlock as Props } from '@/payload-types'
import { getImageProps } from '@/utilities/ui'
import Image from 'next/image'
import type React from 'react'

export const ImageWithDualContentBlock: React.FC<Props> = ({ left, right }) => {
  const { src, alt } = getImageProps(left?.image)
  return (
    <>
      <section className="grid md:grid-cols-2">
        <div className="col-span-1 w-full h-full relative">
          <Image
            src={src}
            alt={alt}
            className="object-cover object-right w-full md:h-[700px]"
            width={1920}
            height={1080}
          />
        </div>
        <div className="col-span-1 grid grid-rows-2">
          <div className="row-span-1 bg-black/90 text-background flex flex-col items-center justify-center h-full w-full p-4">
            <main className="prose w-full">
              <RichText data={right.topContent!} />
            </main>
          </div>
          <div className="row-span-1 bg-primary text-primary-foreground flex flex-col items-center justify-center h-full w-full p-4">
            <main className="prose w-full">
              <RichText data={right.bottomContent!} />
            </main>
          </div>
        </div>
      </section>
    </>
  )
}

export default ImageWithDualContentBlock
