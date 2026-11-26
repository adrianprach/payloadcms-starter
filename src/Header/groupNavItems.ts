import type { CMSLinkType } from '@/components/Link'
import type { Header } from '@/payload-types'

export type HeaderNavItem = NonNullable<Header['navItems']>[number]

export type NavEntry =
  | { type: 'link'; link: CMSLinkType; id: string }
  | { type: 'group'; group: string; links: CMSLinkType[]; id: string }

export function groupNavItems(navItems: HeaderNavItem[]): NavEntry[] {
  const entries: NavEntry[] = []
  const groupIndices = new Map<string, number>()

  navItems.forEach((item, index) => {
    const link = item.link
    const group = link.group?.trim()

    if (!group) {
      entries.push({
        type: 'link',
        link,
        id: item.id ?? `link-${index}`,
      })
      return
    }

    const groupKey = group.toLowerCase()
    const existingIndex = groupIndices.get(groupKey)

    if (existingIndex !== undefined) {
      const entry = entries[existingIndex]
      if (entry.type === 'group') {
        entry.links.push(link)
      }
      return
    }

    groupIndices.set(groupKey, entries.length)
    entries.push({
      type: 'group',
      group,
      links: [link],
      id: item.id ?? `group-${groupKey}-${index}`,
    })
  })

  return entries
}
