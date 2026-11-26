import type { IconName } from '@/components/Icon'
import type React from 'react'

export const COLS_SPAN_COLUMNS = {
  full: 'full',
  half: '8',
  oneThird: '5',
  twoThirds: '10',
  oneFourth: '4',
}

export const CARD_COLUMNS = {
  full: 'col-span-full w-full',
  half: 'col-span-2 md:col-span-8',
  oneThird: 'col-span-1 md:col-span-5',
  twoThirds: 'col-span-3 md:col-span-10',
  oneFourth: 'col-span-1 md:col-span-4',
}

/** Stable `data-key` identifiers for cards (DOM + tests). */
export const CardDataKey = {
  style2: 'card-style-2',
  style3: 'card-style-3',
  style4: 'card-style-4',
  style5: 'card-style-5',
  style6: 'card-style-6',
  style7: 'card-style-7',
  style8: 'card-style-8',
  default: 'card-default',
  post: 'post-card',
  postV2: 'post-card-v2',
  person: 'person-card',
} as const

export type CardDataKeyName = (typeof CardDataKey)[keyof typeof CardDataKey]

/** Build a scoped data-key, e.g. `content-card-style-2-0`. */
export function cardDataKey(
  name: CardDataKeyName | string,
  options?: { context?: string; id?: string | number },
): string {
  const base = options?.context ? `${options.context}-${name}` : name
  return options?.id !== undefined && options.id !== '' ? `${base}-${options.id}` : base
}

export type BaseStyleCardProps = {
  icon?: IconName
  inner: React.ReactNode
  size?: keyof typeof COLS_SPAN_COLUMNS
  /** Sets the `data-key` attribute on the card root element. */
  dataKey?: string
  className?: string
}

/** Keep RichText/prose readable when Style5Card hovers to primary background. */
export const style5CardContentClassName = [
  '[&_.prose]:transition-colors',
  'group-hover:[&_.prose]:text-primary-foreground',
  'group-hover:[&_.prose]:[--tw-prose-body:var(--primary-foreground)]',
  'group-hover:[&_.prose]:[--tw-prose-headings:var(--primary-foreground)]',
  'group-hover:[&_.prose]:[--tw-prose-bold:var(--primary-foreground)]',
  'group-hover:[&_.prose]:[--tw-prose-links:var(--primary-foreground)]',
  'group-hover:[&_.payload-richtext_strong]:text-primary-foreground',
  'group-hover:[&_.payload-richtext_b]:text-primary-foreground',
  'group-hover:[&_.payload-richtext_h1]:text-primary-foreground',
  'group-hover:[&_.payload-richtext_h2]:text-primary-foreground',
  'group-hover:[&_.payload-richtext_h3]:text-primary-foreground',
  'group-hover:[&_.payload-richtext_h4]:text-primary-foreground',
  'group-hover:[&_.payload-richtext_p]:text-primary-foreground',
  'group-hover:[&_.payload-richtext_li]:text-primary-foreground',
  'group-hover:[&_.payload-richtext_.text-primary]:text-primary-foreground',
  'group-hover:[&_.payload-richtext_.text-muted-foreground]:text-primary-foreground/90',
  'group-hover:[&_a]:text-primary-foreground',
].join(' ')
