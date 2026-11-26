import { cn } from '@/utilities/ui'

export const HEADER_DATA_THEME = 'dark' as const

/** Header nav link colors — foreground default, primary on hover/active (see HEADER_DATA_THEME). */
const headerNavLinkBase = cn(
  '!bg-transparent shadow-none',
  'text-foreground',
  'hover:!bg-transparent hover:!text-primary',
  'focus:!bg-transparent focus:!text-primary/80',
  'data-[active=true]:!bg-transparent data-[active=true]:!text-primary',
  'data-[active=true]:hover:!bg-transparent data-[active=true]:hover:!text-primary/80',
  'focus-visible:ring-0 focus-visible:outline-none',
)

export const headerNavTopLinkClassName = cn(
  headerNavLinkBase,
  'text-md flex h-full !flex-row items-center justify-center !gap-0 font-medium !p-0',
)

export const headerNavDropdownLinkClassName = cn(
  headerNavLinkBase,
  'flex w-full !flex-row items-center justify-start rounded-sm px-2 py-1.5 text-sm font-medium',
)

export const headerNavMobileLinkClassName = cn(headerNavLinkBase, 'block py-1.5 !px-0')

export const headerNavTriggerClassName = cn(
  headerNavLinkBase,
  'text-md flex h-full !flex-row items-center !gap-1 font-medium !p-0',
  'data-[state=open]:!text-primary',
  '[&_svg]:text-foreground [&_svg]:opacity-80',
  'data-[state=open]:[&_svg]:text-primary data-[state=open]:[&_svg]:opacity-100',
)

export const headerNavDropdownContentClassName = cn(
  '!bg-card !text-foreground border-border shadow-lg',
)

/** Portaled surfaces (mobile menu) — set data-theme={HEADER_DATA_THEME} on the element. */
export const headerNavPortaledSurfaceClassName = cn('bg-background text-foreground border-border')
