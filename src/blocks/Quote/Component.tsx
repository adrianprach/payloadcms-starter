import React, { Fragment } from 'react'

import type { QuoteBlock as QuoteBlockProps } from '@/payload-types'

import RichText from '@/components/RichText'

export const QuoteBlock: React.FC<QuoteBlockProps> = ({ richText }) => {
  return (
    <Fragment>
          {richText && <RichText className="mb-0 text-primary font-extrabold text-xl" data={richText} enableGutter={false} />}
    </Fragment>
  )
}
