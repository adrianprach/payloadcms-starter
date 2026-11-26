'use client'
import RichText from '@/components/RichText'
import type { ContentColumnsBlock as Props } from '@/payload-types'
import type React from 'react'
import { RenderColumns } from '../Content/Component'
import { cn } from '@/utilities/ui'

export const ContentColumnsBlock: React.FC<Props> = ({ content, columns, background }) => {
  return (
    <section id="content-columns-block" className={cn(background)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:flex-row gap-8">
          {content && (
            <aside className="flex-1">
              <RichText data={content} enableGutter={false} />
            </aside>
          )}
          <article className="space-y-4 max-w-md md:space-y-6 mt-4 md:mt-0">
            <RenderColumns columns={columns} />
          </article>
        </div>
      </div>
    </section>
  )
}

export default ContentColumnsBlock
