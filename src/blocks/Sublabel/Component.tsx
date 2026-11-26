import React, { Fragment } from 'react'

import SublabelBlockV1 from '@/components/Sublabel/Block'
import type { SublabelBlock as BlockProps } from '@/payload-types'

export const SublabelBlock: React.FC<BlockProps> = ({ label, layout }) => {
  return (
    <Fragment>
      <SublabelBlockV1 label={label} layout={layout} />
    </Fragment>
  )
}
