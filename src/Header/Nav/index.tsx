'use client'

import React, { useMemo } from 'react'
import Link from 'next/link'
import { SearchIcon } from 'lucide-react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/utilities/ui'

import { groupNavItems } from '../groupNavItems'
import { HEADER_DATA_THEME, headerNavDropdownContentClassName } from '../navStyles'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navEntries = useMemo(() => groupNavItems(data?.navItems || []), [data?.navItems])

  return (
    <nav className="flex gap-3 items-center">
      {navEntries.map((entry) => {
        if (entry.type === 'link') {
          return <CMSLink key={entry.id} {...entry.link} appearance="link" />
        }

        return (
          <Popover key={entry.id}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="text-sm font-medium text-foreground hover:bg-transparent hover:text-primary"
              >
                {entry.group}
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              data-theme={HEADER_DATA_THEME}
              className={cn(headerNavDropdownContentClassName, 'flex flex-col gap-1 p-2')}
            >
              {entry.links.map((link, index) => (
                <CMSLink
                  key={`${entry.id}-link-${index}`}
                  {...link}
                  appearance="link"
                  className="justify-start px-2 py-1.5 text-foreground hover:text-primary"
                />
              ))}
            </PopoverContent>
          </Popover>
        )
      })}
      <Link href="/search">
        <span className="sr-only">Search</span>
        <SearchIcon className="w-5 text-primary" />
      </Link>
    </nav>
  )
}
