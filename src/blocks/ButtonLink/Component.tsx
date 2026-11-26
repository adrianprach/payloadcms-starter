import React from 'react'

import type { ButtonLinkBlock as ButtonLinkProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'

export const ButtonLinkBlock: React.FC<ButtonLinkProps> = ({ links }) => {
  return (
      <div className="flex flex-row gap-4">
        {(links || []).map(({ link }, i) => {
          return <CMSLink key={i} size="lg" {...link} className='no-underline font-medium rounded-none' />
        })}
      </div>
  )
}
