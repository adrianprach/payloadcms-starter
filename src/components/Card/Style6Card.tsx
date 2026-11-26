import { cn } from '@/utilities/ui'
import React from 'react'

import Icon from '@/components/Icon'
import { CardContent } from '@/components/ui/card'

import { BaseStyleCardProps, CardDataKey, COLS_SPAN_COLUMNS } from './constant'

const colsSpanClasses = COLS_SPAN_COLUMNS

export type Style6CardProps = BaseStyleCardProps

export const Style6Card = ({
  icon,
  inner,
  size,
  dataKey = CardDataKey.style6,
  className,
}: Style6CardProps) => (
  <div
    data-key={dataKey}
    className={cn(
      'group border hover:bg-primary hover:text-primary-foreground rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-background relative',
      size == 'full' ? 'col-span-full' : `col-span-${colsSpanClasses[size!]}`,
      className,
    )}
  >
    {icon && icon != 'none' ? (
      <div className="flex gap-2 p-2">
        <aside className="pr-2">
          <Icon
            name={icon}
            className=" bg-primary/10 rounded-md p-2 text-primary group-hover:bg-background group-hover:text-primary text-md size-10"
          />
        </aside>
        <div>{inner}</div>
      </div>
    ) : (
      <CardContent>{inner}</CardContent>
    )}
  </div>
)
