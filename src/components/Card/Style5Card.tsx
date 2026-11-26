import { cn } from '@/utilities/ui'
import React, { Fragment } from 'react'

import Icon from '@/components/Icon'
import { CardContent } from '@/components/ui/card'

import {
  BaseStyleCardProps,
  CardDataKey,
  COLS_SPAN_COLUMNS,
  style5CardContentClassName,
} from './constant'

const colsSpanClasses = COLS_SPAN_COLUMNS

export type Style5CardProps = BaseStyleCardProps

export const Style5Card = ({
  icon,
  inner,
  size,
  dataKey = CardDataKey.style5,
  className,
}: Style5CardProps) => (
  <div
    data-key={dataKey}
    className={cn(
      'group border hover:bg-primary hover:text-primary-foreground rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-background relative pt-4',
      size == 'full' ? 'col-span-full' : `col-span-${colsSpanClasses[size!]}`,
      className,
    )}
  >
    {icon && icon != 'none' && (
      <Fragment>
        <aside className="">
          <Icon
            name={icon}
            className="ml-6 bg-primary/10 rounded-md p-2 text-primary group-hover:bg-background group-hover:text-primary text-md size-10"
          />
        </aside>
        <div className="mb-6" />
      </Fragment>
    )}
    <CardContent className={style5CardContentClassName}>{inner}</CardContent>
  </div>
)
