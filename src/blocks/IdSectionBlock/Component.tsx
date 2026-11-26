import { cn } from '@/utilities/ui'
import React from 'react'
import { IdSectionBlock as Props} from "@/payload-types"


export const IdSectionBlock: React.FC<Props> = ({ theme, content, background, height, width }) => {
  return (
    <section
      id={content}
      className={cn(background)}
      data-theme={theme}
      style={{
        height: height && height !== 'auto' ? height : undefined,
        width: width && width !== 'auto' ? width : undefined,
      }}
    ></section>
  )
}
