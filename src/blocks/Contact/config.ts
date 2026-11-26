import type { Block } from 'payload'
import { CONTENT } from '../common/content'
import { columnFields } from '../Content/config'
import { FormBlock } from '../Form/config'

export const Contact: Block = {
  slug: 'contactSection',
  interfaceName: 'ContactSection',
  // imageURL: '/blocks/about-section.png',
  fields: [
    CONTENT,
    {
      name: 'columns',
      type: 'array',
      admin: {
        initCollapsed: true,
      },
      fields: columnFields,
    },
    {
      name: "mapEmbed",
      type: "text",
      label: "Map Embed URL"
    },
    {
      blocks: [FormBlock],
      type: 'blocks',
      name: 'form',
      maxRows: 1,
      minRows: 1,
      required: true
    },
  ],
  labels: {
    plural: 'Contacts',
    singular: 'Contact',
  },
}
