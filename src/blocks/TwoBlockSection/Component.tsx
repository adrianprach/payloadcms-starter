'use client'
import { cardDataKey, CardDataKey } from '@/components/Card/constant'
import { Style2Card } from '@/components/Card/Style2Card'
import SublabelBlockV1 from '@/components/Sublabel/Block'
import { Heading2, Heading3 } from '@/components/Typography/Heading'
import { Button } from '@/components/ui/button'
import type { TwoBlockSectionBlock as Props } from '@/payload-types'
import { cn, getImageProps } from '@/utilities/ui'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type React from 'react'
import { Fragment } from 'react'

export const TwoSectionBlock: React.FC<Props> = ({ first, mid, last }) => {
  const showcases = [
    { label: mid.label1, sublabel: mid.sublabel1 },
    { label: mid.label2, sublabel: mid.sublabel2 },
    { label: mid.label3, sublabel: mid.sublabel3 },
  ]

  return (
    <>
      <div className="bg-accent">
        <section className="grid grid-cols-1 lg:grid-cols-3 mx-auto lg:w-[80vw] px-4 lg:px-0 pt-20 pb-40">
          <article className="col-span-1">
            <SublabelBlockV1 label="Our Service" />
            <Heading2>{first.title}</Heading2>
            <p className="text-muted-foreground/65 text-balance">{first.description}</p>
          </article>
          <article className="mt-8 lg:mt-0 col-span-2 flex flex-col md:flex-row gap-4">
            {first.projects?.map((item, projectIndex) => {
              const { src, alt } = getImageProps(item.image)
              return (
                <Style2Card
                  key={`two-block-${CardDataKey.style2}-${projectIndex}`}
                  dataKey={cardDataKey(CardDataKey.style2, {
                    context: 'two-block',
                    id: projectIndex,
                  })}
                  inner={
                    <Fragment>
                      <Image
                        src={src}
                        alt={alt}
                        width={500}
                        height={300}
                        className="w-full h-auto object-cover rounded-lg mb-4"
                      />
                      <p className="text-primary text-shadow-2xs text-xs">{item.label}</p>
                      <Heading3 className="md:text-2xl">{item.title}</Heading3>
                    </Fragment>
                  }
                />
              )
            })}
          </article>
        </section>
        <section className="relative bg-background">
          <article className="absolute inset-0 -mt-20 h-50 bg-background grid grid-cols-1 sm:grid-cols-3 px-4 py-12 lg:w-[80vw] mx-auto border-2 shadow-xs border-t-primary border-l-primary mb-4">
            <div className="col-span-2 flex justify-around items-center sm:gap-4">
              {showcases.map((item, itemIndex) => (
                <div key={`2-block-showcase-${itemIndex}`}>
                  <p className="relative z-10 text-primary text-2xl sm:text-6xl font-bold">
                    {item.label}
                  </p>
                  <p>{item.sublabel}</p>
                </div>
              ))}
            </div>
            <div className="mx-auto">
              <Heading3>{mid.tagline}</Heading3>
            </div>
          </article>
          <article
            className={cn(
              'grid md:grid-cols-4 pt-20 lg:w-[80vw] px-4 lg:px-0 mx-auto pb-20',
              'items-center mb-20',
            )}
          >
            <div className="md:col-span-2">
              <SublabelBlockV1 label={last.label} className="pt-32" />
              <Heading2 className="max-w-md">{last.title}</Heading2>
            </div>
            <div className="hidden md:block col-span-1 h-1 bg-primary w-11/12 px-2 mt-36 mx-4"></div>
            <Button className={'rounded-none mt-36 w-36 justify-self-end'} asChild>
              <Link href={last.url || '#'}>
                {last.actionLabel} <ArrowRight />
              </Link>
            </Button>
            <div className="col-span-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-items-center space-x-2">
              {last.employee?.map((item, itemIndex) => {
                const { src, alt } = getImageProps(item.image)
                return (
                  <div key={`employee-card-${itemIndex}`}>
                    <Image
                      src={src}
                      alt={alt}
                      width={100}
                      height={100}
                      className="w-full h-72 md:w-64 object-cover mb-4"
                    />
                    <Heading3>{item.title}</Heading3>
                    <p>{item.label}</p>
                  </div>
                )
              })}
            </div>
          </article>
        </section>
      </div>
    </>
  )
}

export default TwoSectionBlock
