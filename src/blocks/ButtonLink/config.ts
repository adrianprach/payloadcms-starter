import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkGroup } from '../../fields/linkGroup'

export const ButtonLink: Block = {
  slug: 'buttonLink',
  interfaceName: 'ButtonLinkBlock',
  fields: [
     linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
  ],
  labels: {
    plural: 'Buttons and Links',
    singular: 'Button and link',
  },
}
