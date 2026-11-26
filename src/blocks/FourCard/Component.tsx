import React, { Fragment } from 'react'

import type { FourCardBlock as FourCardProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Style2Card } from '@/components/Card/Style2Card'
import RichText from '@/components/RichText'
import PersonCard from '@/components/Card/PersonCard'
import { cardDataKey, CardDataKey } from '@/components/Card/constant'
import { getImageProps } from '@/utilities/ui'

export const FourCardBlock: React.FC<FourCardProps> = ({
  primary: { blocks },
  secondary: { label, title, image, content, imageLabel1, imageLabel2, imageTitle, imageSubtitle },
}) => {
  const { src, alt } = getImageProps(image)
  return (
    <section className="flex flex-col lg:flex-row w-full bg-background md:w-[80vw] justify-between mx-auto gap-2">
      <section className="grid grid-cols-4 gap-2 px-4 lg:px-2 lg:gap-4 lg:flex-3/5">
        {blocks.map((item, itemIndex) => (
          <Style2Card
            key={`four-card-${CardDataKey.style2}-${itemIndex}`}
            dataKey={cardDataKey(CardDataKey.style2, { context: 'four-card', id: itemIndex })}
            inner={
              <Fragment>
                <h2 className="text-xl font-extrabold tracking-wide mb-1 text-foreground/80">
                  {item.title}
                </h2>
                {item.content && (
                  <RichText
                    className="text-foreground/65 text-sm"
                    data={item.content}
                    enableGutter={false}
                    enableProse={false}
                  />
                )}
              </Fragment>
            }
            size="oneFourth"
            className={itemIndex % 2 != 0 ? 'mt-6' : ''}
            icon={'none'}
          />
        ))}
      </section>
      <aside className="w-full lg:flex-2/5 lg:ml-4 pt-8">
        <article className='px-4 md:px-2'>
        <div className="mb-2">
          <span className="block text-primary-foreground font-light text-xl border-b-4 border-primary pb-1 w-fit">
            {label}
          </span>
        </div>
        <h2 className="text-md md:text-4xl font-extrabold text-foreground mb-4 leading-tight text-balance">
          {title}
        </h2>
        {content && (
          <RichText
            className="text-muted-foreground/65"
            data={content}
            enableGutter={false}
            enableProse={false}
          />
        )}
        </article>
        <div className='w-full scale-85 sm:scale-95 md:scale-100'>
        <PersonCard
          dataKey={cardDataKey(CardDataKey.person, { context: 'four-card' })}
          imageSrc={src}
          imageAlt={alt}
          label1={imageLabel1}
          label2={imageLabel2}
          title={imageTitle}
          subtitle={imageSubtitle}
        />
        </div>
      </aside>
    </section>
  )
}
