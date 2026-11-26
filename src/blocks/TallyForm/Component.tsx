import React, { Fragment } from 'react'

import type { TallyFormBlock as Props } from '@/payload-types'

export const TallyFormBlock: React.FC<Props> = ({ tallyLink, iframeProps }) => {
  return (
    <section className='lg:max-w-[80vw]'>
      <iframe
        data-tally-src={tallyLink}
        loading="lazy"
        width="100%"
        height="276"
        className='mx-auto'
        marginHeight={0}
        marginWidth={0}
        src={tallyLink}
        {...iframeProps as React.IframeHTMLAttributes<HTMLIFrameElement>}
      ></iframe>
    </section>
  )
}
