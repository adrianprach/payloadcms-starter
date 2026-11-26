import { cn } from '@/utilities/ui'
import React, { Fragment } from 'react'

import Icon from '@/components/Icon'
import { CardContent } from '@/components/ui/card'

import { BaseStyleCardProps, CardDataKey, CARD_COLUMNS } from './constant'

const colsSpanClasses = CARD_COLUMNS

export type Style3CardProps = BaseStyleCardProps

export const Style3Card = ({
  icon,
  inner,
  size,
  dataKey = CardDataKey.style3,
  className,
}: Style3CardProps) => (
  <div
    data-key={dataKey}
    className={cn(
      `rounded-xl shadow-sm hover:shadow-md transition-shadow bg-background relative pt-4
      ${colsSpanClasses[size!]}`,
      'w-full md:max-w-96',
      className,
    )}
  >
    {icon && icon != 'none' && (
      <Fragment>
        <aside className="">
          <Icon name={icon} className="ml-6 text-primary text-md size-8" />
        </aside>
        <div className="mb-6" />
      </Fragment>
    )}
    <CardContent>{inner}</CardContent>
  </div>
)
