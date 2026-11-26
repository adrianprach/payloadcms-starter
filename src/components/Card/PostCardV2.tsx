'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment } from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'

import { cardDataKey, CardDataKey } from './constant'
import { Badge } from '../ui/badge'

export type CardPostData = Pick<Post, 'slug' | 'categories' | 'meta' | 'title' | 'tags'>

export const PostCardV2: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: 'posts'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo, showCategories, title: titleFromProps } = props

  const { slug, categories, meta, title, tags } = doc || {}
  const { description, image: metaImage } = meta || {}

  const hasCategories = categories && Array.isArray(categories) && categories.length > 0
  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ') // replace non-breaking space with white space
  const href = `/${relationTo}/${slug}`

  return (
    <article
      data-key={cardDataKey(CardDataKey.postV2, { id: slug ?? titleToUse ?? 'unknown' })}
      className={cn(
        'border border-border rounded-lg overflow-hidden bg-card group hover:cursor-pointer hover:bg-primary/30',
        className,
      )}
      ref={card.ref}
    >
      <div className="p-4">
        {showCategories && hasCategories && (
          <div className="uppercase text-sm mb-4">
            {showCategories && hasCategories && (
              <div>
                {categories?.map((category, index) => {
                  if (typeof category === 'object') {
                    const { title: titleFromCategory } = category

                    const categoryTitle = titleFromCategory || 'Untitled category'

                    const isLast = index === categories.length - 1

                    return (
                      <Fragment key={index}>
                        {categoryTitle}
                        {!isLast && <Fragment>, &nbsp;</Fragment>}
                      </Fragment>
                    )
                  }

                  return null
                })}
              </div>
            )}
          </div>
        )}
        {titleToUse && (
          <div className="prose-sm">
            <h3>
              <Link className="not-prose" href={href} ref={link.ref}>
                {titleToUse}
              </Link>
            </h3>
            {tags && (
              <div className="space-x-2 -mt-1 -mb-1">
                {tags?.map(({ tag }, i) => (
                  <Badge variant={'secondary'} key={`i-${tag}-${i}`} className='text-[10px] group-hover:bg-primary group-hover:bg-primary-foreground'>
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        )}
        {description && <div className="mt-3 text-xs">{description && <p>{sanitizedDescription}</p>}</div>}
      </div>
    </article>
  )
}
