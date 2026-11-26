'use client'

import { getLinkHref, isLinkActive, type CMSLinkType } from '@/components/Link'
import { NavigationMenuLink } from '@/components/ui/navigation-menu'

import {
  headerNavDropdownLinkClassName,
  headerNavMobileLinkClassName,
  headerNavTopLinkClassName,
} from './navStyles'

type NavLinkProps = {
  link: CMSLinkType
  path: string
  variant?: 'default' | 'mobile' | 'dropdown'
}

const variantClassNames = {
  default: headerNavTopLinkClassName,
  mobile: headerNavMobileLinkClassName,
  dropdown: headerNavDropdownLinkClassName,
} as const

export const NavLink: React.FC<NavLinkProps> = ({ link, path, variant = 'default' }) => {
  const { label, newTab } = link
  const href = getLinkHref(link)

  if (!href) return null

  const newTabProps = newTab ? { rel: 'noopener noreferrer' as const, target: '_blank' as const } : {}

  return (
    <NavigationMenuLink
      active={isLinkActive(href, path)}
      href={href}
      {...newTabProps}
      className={variantClassNames[variant]}
    >
      {label}
    </NavigationMenuLink>
  )
}
