import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'

import type { Page, Post } from '@/payload-types'
import Icon, { IconName } from '../Icon'

export type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  group?: string | null
  label?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages' | 'posts'
    value: Page | Post | string | number
  } | null
  size?: ButtonProps['size'] | null
  type?: 'custom' | 'reference' | null
  url?: string | null
  icon?: IconName | null
  iconPosition?: 'left' | 'right' | null
}

export function getLinkHref(link: Pick<CMSLinkType, 'type' | 'reference' | 'url'>): string | null {
  const { type, reference, url } = link

  if (type === 'reference' && typeof reference?.value === 'object' && reference.value.slug) {
    return `${reference.relationTo !== 'pages' ? `/${reference.relationTo}` : ''}/${reference.value.slug}`
  }

  return url ?? null
}

export function isLinkActive(href: string, path: string): boolean {
  return path.length <= 2 ? href === path : path.includes(href)
}

export function isNavGroupActive(links: Pick<CMSLinkType, 'type' | 'reference' | 'url'>[], path: string): boolean {
  return links.some((link) => {
    const href = getLinkHref(link)
    return href ? isLinkActive(href, path) : false
  })
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    appearance = 'inline',
    children,
    className,
    label,
    newTab,
    size: sizeFromProps,
    icon,
    iconPosition,
    ...linkFields
  } = props

  const href = getLinkHref(linkFields)

  if (!href) return null

  const size = appearance === 'link' ? 'clear' : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'inline') {
    return (
      <Link className={cn(className)} href={href} {...newTabProps}>
        {icon && iconPosition === 'left' && <Icon name={icon} className="inline-block mr-1" />}
        {label && label}
        {children && children}
        {icon && iconPosition === 'right' && <Icon name={icon} className="inline-block ml-1" />}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link className={cn(className)} href={href} {...newTabProps}>
        {icon && iconPosition === 'left' && <Icon name={icon} className="size-4 mr-1 mb-0.5" />}
        {label && label}
        {children && children}
        {icon && iconPosition === 'right' && <Icon name={icon} className="size-4 ml-1 mb-0.5" />}
      </Link>
    </Button>
  )
}
