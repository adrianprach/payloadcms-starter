import type { Block } from 'payload'
import { CONTENT } from '../common/content'
import { columnFields } from '../Content/config'
import { BACKGROUND } from '../common/background'

export const ContentColumnsBlock: Block = {
  slug: 'contentColumns',
  interfaceName: 'ContentColumnsBlock',
  fields: [
    BACKGROUND,
    CONTENT,
    {
      name: 'columns',
      type: 'array',
      admin: {
        initCollapsed: true,
      },
      fields: columnFields,
    },
  ],
  labels: {
    plural: 'Content Columns',
    singular: 'Content Column',
  },
}
