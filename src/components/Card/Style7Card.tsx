import { cn } from '@/utilities/ui'
import React from 'react'

import Icon from '@/components/Icon'
import { CardContent } from '@/components/ui/card'

import { BaseStyleCardProps, CardDataKey, COLS_SPAN_COLUMNS } from './constant'

const colsSpanClasses = COLS_SPAN_COLUMNS

export type Style7CardProps = BaseStyleCardProps

export const Style7Card = ({
  icon,
  inner,
  size,
  dataKey = CardDataKey.style7,
  className,
}: Style7CardProps) => (
  <div
    data-key={dataKey}
    className={cn(
      'group border-none shadow-none hover:border-2 rounded-2xl transition-shadow relative',
      size == 'full' ? 'col-span-full' : `col-span-${colsSpanClasses[size!]}`,
      className,
    )}
  >
    {icon && 'none' != icon ? (
      <div className="flex gap-2 p-2">
        <aside className="pr-2">
          <Icon
            name={icon}
            className="bg-primary/10 rounded-md p-2 text-primary group-hover:text-primary text-md size-10"
          />
        </aside>
        <div>{inner}</div>
      </div>
    ) : (
      <CardContent>{inner}</CardContent>
    )}
  </div>
)
