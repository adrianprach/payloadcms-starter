import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'
import React, { Fragment } from 'react'

import type { ContentBlock as ContentBlockProps } from '@/payload-types'

import { Style2Card } from '@/components/Card/Style2Card'
import { IconName } from '@/components/Icon'
import { CMSLink } from '../../components/Link'
import { Style3Card } from '@/components/Card/Style3Card'
import { Style4Card } from '@/components/Card/Style4Card'
import { Style5Card } from '@/components/Card/Style5Card'
import { Style6Card } from '@/components/Card/Style6Card'
import { Style7Card } from '@/components/Card/Style7Card'
import { CARD_COLUMNS, cardDataKey, CardDataKey, COLS_SPAN_COLUMNS } from '@/components/Card/constant'
import { Style8Card } from '@/components/Card/Style8Card'

const colsSpanClasses = COLS_SPAN_COLUMNS

const OUTER_LAYOUT_CLASS = {
  container: 'p-4 md:p-2 pb-8 pt-12 md:pt-16',
  'container-v2': 'px-4 py-10 md:p-20',
  flex: 'p-4 md:p-2',
  'grid-center': 'md:prose-md',
}

const INNER_LAYOUT_CLASSES = {
  container: 'grid grid-cols-4 lg:grid-cols-16 gap-8 md:w-[80vw] md:mx-auto',
  'container-v2': 'grid grid-cols-4 lg:grid-cols-16 gap-8 max-w-7xl mx-auto',
  flex: 'flex flex-col md:flex-row gap-8 md:gap-12 justify-center md:w-[80vw] md:mx-auto',
  'grid-center':
    'p-4 md:p-2 flex flex-col lg:text-center w-full lg:w-[80vw] justify-center mx-auto gap-2 items-center',
}

type TColumns = Pick<ContentBlockProps, 'columns'>

export const RenderColumns = ({ columns }: TColumns) => {
  return (
    <Fragment>
      {columns &&
        columns.length > 0 &&
        columns.map((col, index) => {
          const { enableLink, link, richText, size, style, icon } = col

          const inner = (
            <Fragment key={index}>
              {richText && <RichText data={richText} enableGutter={false} />}
              {enableLink && <CMSLink {...link} />}
            </Fragment>
          )

          switch (style) {
            case 'style-2':
              return (
                <Style2Card
                  key={`content-${CardDataKey.style2}-${index}`}
                  dataKey={cardDataKey(CardDataKey.style2, { context: 'content', id: index })}
                  icon={icon as IconName}
                  inner={inner}
                  size={size as keyof typeof colsSpanClasses}
                />
              )
            case 'style-3':
              return (
                <Style3Card
                  key={`content-${CardDataKey.style3}-${index}`}
                  dataKey={cardDataKey(CardDataKey.style3, { context: 'content', id: index })}
                  icon={icon as IconName}
                  inner={inner}
                  size={size as keyof typeof colsSpanClasses}
                />
              )
            case 'style-4':
              return (
                <Style4Card
                  key={`content-${CardDataKey.style4}-${index}`}
                  dataKey={cardDataKey(CardDataKey.style4, { context: 'content', id: index })}
                  icon={icon as IconName}
                  inner={inner}
                  size={size as keyof typeof colsSpanClasses}
                />
              )
            case 'style-5':
              return (
                <Style5Card
                  key={`content-${CardDataKey.style5}-${index}`}
                  dataKey={cardDataKey(CardDataKey.style5, { context: 'content', id: index })}
                  icon={icon as IconName}
                  inner={inner}
                  size={size as keyof typeof colsSpanClasses}
                />
              )
            case 'style-6':
              return (
                <Style6Card
                  key={`content-${CardDataKey.style6}-${index}`}
                  dataKey={cardDataKey(CardDataKey.style6, { context: 'content', id: index })}
                  icon={icon as IconName}
                  inner={inner}
                  size={size as keyof typeof colsSpanClasses}
                />
              )
            case 'style-7':
              return (
                <Style7Card
                  key={`content-${CardDataKey.style7}-${index}`}
                  dataKey={cardDataKey(CardDataKey.style7, { context: 'content', id: index })}
                  icon={icon as IconName}
                  inner={inner}
                  size={size as keyof typeof colsSpanClasses}
                />
              )
            case 'style-8':
              return (
                <Style8Card
                  key={`content-${CardDataKey.style8}-${index}`}
                  dataKey={cardDataKey(CardDataKey.style8, { context: 'content', id: index })}
                  icon={icon as IconName}
                  inner={inner}
                  size={size as keyof typeof colsSpanClasses}
                />
              )
          }

          return (
            <div
              className={cn(CARD_COLUMNS[size!])}
              key={`content-${CardDataKey.default}-${index}`}
              data-key={cardDataKey(CardDataKey.default, { context: 'content', id: index })}
            >
              <div className="max-w-7xl mx-auto">{inner}</div>
            </div>
          )
        })}
    </Fragment>
  )
}

export const ContentBlock: React.FC<ContentBlockProps> = (props) => {
  const { columns, layout, background } = props

  return (
    <div className={cn(OUTER_LAYOUT_CLASS[layout], background)}>
      <div className={cn(INNER_LAYOUT_CLASSES[layout])}>
        <RenderColumns columns={columns} />
      </div>
    </div>
  )
}
