
import { cn } from '@/utilities/ui'
import React from 'react'

import { PostCardV2 } from '../Card/PostCardV2'
import { CollectionArchiveProps } from '.'
import RichText from '../RichText'

export const CollectionArchiveV2: React.FC<CollectionArchiveProps> = (props) => {
  const { posts, background, id, introContent } = props

  return (
    <div className={cn('py-16', background)} id={`collection-archive-2-block-${id}`}>
      <article className='px-8 xl:container '>
        {introContent && (
          <div className="mb-10">
            <RichText className="ms-0 max-w-3xl" data={introContent} enableGutter={false} />
          </div>
        )}
        <div className={cn('')}>
          <div>
            <div className="grid grid-cols-4 sm:grid-cols-8 xl:grid-cols-12 gap-y-4 gap-x-4 lg:gap-y-8 lg:gap-x-8 xl:gap-x-8">
              {posts?.map((result, index) => {
                if (typeof result === 'object' && result !== null) {
                  return (
                    <div className="col-span-4" key={index}>
                      <PostCardV2 className="h-full" doc={result} relationTo="posts" />
                    </div>
                  )
                }

                return null
              })}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
