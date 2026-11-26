import { cn } from '@/utilities/ui'
import React, { Fragment } from 'react'

import Icon from '@/components/Icon'
import { CardContent } from '@/components/ui/card'

import { BaseStyleCardProps, CardDataKey, COLS_SPAN_COLUMNS } from './constant'

const colsSpanClasses = COLS_SPAN_COLUMNS

export type Style4CardProps = BaseStyleCardProps

export const Style4Card = ({
  icon,
  inner,
  size,
  dataKey = CardDataKey.style4,
  className,
}: Style4CardProps) => (
  <div
    data-key={dataKey}
    className={cn(
      `group border hover:border-primary rounded-xl shadow-sm hover:shadow-md transition-shadow bg-background relative pt-4
      col-span-${colsSpanClasses[size!]}`,
      className,
    )}
  >
    {icon && icon != 'none' && (
      <Fragment>
        <aside className="">
          <Icon
            name={icon}
            className="ml-6 bg-primary/10 rounded-md p-2 text-primary group-hover:bg-primary group-hover:text-primary-foreground text-md size-10"
          />
        </aside>
        <div className="mb-6" />
      </Fragment>
    )}
    <CardContent>{inner}</CardContent>
  </div>
)
