'use client'

import { isLinkActive } from '@/components/Link'
import { NavigationMenuLink } from '@/components/ui/navigation-menu'

import { headerNavMobileLinkClassName } from './navStyles'

const SEARCH_PATH = '/search'

type SearchNavLinkProps = {
  path: string
}

export const SearchNavLink: React.FC<SearchNavLinkProps> = ({ path }) => {
  return (
    <NavigationMenuLink
      active={isLinkActive(SEARCH_PATH, path)}
      href={SEARCH_PATH}
      className={headerNavMobileLinkClassName}
    >
      Search
    </NavigationMenuLink>
  )
}
