import type { Field, GroupField } from 'payload'
import deepMerge from '@/utilities/deepMerge'

type InternalLinkType = (options?: {
  overrides?: Partial<GroupField>
}) => Field

export const internalLink: InternalLinkType = ({ overrides = {} } = {}) => {
  const internalLinkField: GroupField = {
    name: 'internalLink',
    type: 'group',
    admin: {
      hideGutter: true,
    },
    fields: [
      {
        name: 'reference',
        type: 'relationship',
        label: 'Document to link to',
        relationTo: ['pages', 'posts'],
        required: true,
      },
    ],
  }

  return deepMerge(internalLinkField, overrides)
}
