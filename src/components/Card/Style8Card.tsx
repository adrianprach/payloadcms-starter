import { cn } from '@/utilities/ui'
import React from 'react'

import Icon from '@/components/Icon'
import { CardContent } from '@/components/ui/card'

import { BaseStyleCardProps, CardDataKey, COLS_SPAN_COLUMNS } from './constant'

const colsSpanClasses = COLS_SPAN_COLUMNS

export type Style8CardProps = BaseStyleCardProps

export const Style8Card = ({
  icon,
  inner,
  size,
  dataKey = CardDataKey.style8,
  className,
}: Style8CardProps) => (
  <div
    data-key={dataKey}
    className={cn(
      'group border-none shadow-none hover:border-2 rounded-2xl transition-shadow relative',
      size == 'full' ? 'col-span-full' : `col-span-${colsSpanClasses[size!]}`,
      className,
    )}
  >
    {icon && 'none' != icon ? (
      <div className="flex flex-col items-center gap-2 p-2">
        <aside className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/30 mb-2">
          <Icon
            name={icon}
            className="bg-primary p-2 text-primary-foreground text-md size-20 rounded-full"
          />
        </aside>
        <div>{inner}</div>
      </div>
    ) : (
      <CardContent>{inner}</CardContent>
    )}
  </div>
)
