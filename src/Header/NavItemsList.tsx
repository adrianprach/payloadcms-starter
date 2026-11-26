'use client'

import { isNavGroupActive } from '@/components/Link'
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { cn } from '@/utilities/ui'

import type { NavEntry } from './groupNavItems'
import { NavLink } from './NavLink'
import { headerNavDropdownContentClassName, headerNavTriggerClassName } from './navStyles'

type NavItemsListProps = {
  entries: NavEntry[]
  path: string
  isMobile?: boolean
}

export const NavItemsList: React.FC<NavItemsListProps> = ({ entries, path, isMobile = false }) => {
  return (
    <>
      {entries.map((entry) => {
        if (entry.type === 'link') {
          return (
            <NavigationMenuItem key={entry.id} className={isMobile ? 'w-full' : 'h-full'}>
              <NavLink link={entry.link} path={path} variant={isMobile ? 'mobile' : 'default'} />
            </NavigationMenuItem>
          )
        }

        const groupActive = isNavGroupActive(entry.links, path)

        if (isMobile) {
          return (
            <NavigationMenuItem key={entry.id} className="w-full">
              <MobileNavGroup entry={entry} path={path} groupActive={groupActive} />
            </NavigationMenuItem>
          )
        }

        return (
          <NavigationMenuItem key={entry.id} className="h-full">
            <NavigationMenuTrigger
              className={cn(headerNavTriggerClassName, groupActive && '!text-primary')}
            >
              {entry.group}
            </NavigationMenuTrigger>
            <NavigationMenuContent className={headerNavDropdownContentClassName}>
              <ul className="flex min-w-[12rem] flex-col gap-0.5 p-2">
                {entry.links.map((link, index) => (
                  <li key={`${entry.id}-link-${index}`}>
                    <NavLink link={link} path={path} variant="dropdown" />
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        )
      })}
    </>
  )
}

function MobileNavGroup({
  entry,
  path,
  groupActive,
}: {
  entry: Extract<NavEntry, { type: 'group' }>
  path: string
  groupActive: boolean
}) {
  return (
    <div className="flex w-full flex-col gap-1">
      <span
        className={cn(
          'px-2 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground',
          groupActive && 'text-primary',
        )}
      >
        {entry.group}
      </span>
      <div className="flex flex-col gap-0.5 pl-2">
        {entry.links.map((link, index) => (
          <NavLink key={`${entry.id}-link-${index}`} link={link} path={path} variant="mobile" />
        ))}
      </div>
    </div>
  )
}
