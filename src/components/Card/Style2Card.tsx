import { cn } from '@/utilities/ui'
import React, { Fragment } from 'react'

import Icon from '@/components/Icon'
import { Card, CardContent } from '@/components/ui/card'

import { BaseStyleCardProps, CardDataKey, COLS_SPAN_COLUMNS } from './constant'

const colsSpanClasses = COLS_SPAN_COLUMNS

export type Style2CardProps = BaseStyleCardProps

export const Style2Card = ({
  icon,
  inner,
  size,
  dataKey = CardDataKey.style2,
  className,
}: Style2CardProps) => (
  <Card
    data-key={dataKey}
    className={cn(
      `relative rounded-none border-2 border-t-primary border-l-primary pt-4
      ${colsSpanClasses[size!]} inset-shadow-xl inset-shadow-primary`,
      className,
    )}
  >
    {icon && icon != 'none' && (
      <Fragment>
        <aside className="absolute -top-8 left-6">
          <Icon name={icon} className="bg-primary rounded-full w-14 h-14 p-4 text-white" />
        </aside>
        <div className="mb-6"></div>
      </Fragment>
    )}
    <CardContent>{inner}</CardContent>
  </Card>
)
