import {
    FixedToolbarFeature,
    InlineToolbarFeature,
    lexicalEditor,
} from '@payloadcms/richtext-lexical'
import type { Block } from 'payload'
import { CONTENT } from '../common/content'

export const FourCard: Block = {
  slug: 'fourCard',
  interfaceName: 'FourCardBlock',
  fields: [
    {
      label: 'Left block',
      name: 'primary',
      type: 'group',
      required: true,
      fields: [
        {
          label: 'Block',
          name: 'blocks',
          type: 'array',
          required: true,
          fields: [{ name: 'title', type: 'text', required: true }, CONTENT],
          minRows: 4,
          maxRows: 4,
        },
      ],
    },
    {
      label: 'Right block',
      name: 'secondary',
      type: 'group',
      required: true,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          label: 'Section Label',
          defaultValue: 'Why choose us?',
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Title',
          defaultValue: 'What makes us different',
        },
        {
          name: 'content',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
            },
          }),
          label: false,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Main Image',
        },
        {
          name: 'imageTitle',
          type: 'text',
          label: 'Image title',
          required: true,
          defaultValue: 'Jane Doe',
        },
        {
          name: 'imageSubtitle',
          type: 'text',
          label: 'Image subtitle',
          required: true,
          defaultValue: 'Founder & CEO',
        },
        {
          name: 'imageLabel1',
          type: 'text',
          label: 'Image label 1',
          required: true,
          defaultValue: '10+',
        },
        {
          name: 'imageLabel2',
          type: 'text',
          label: 'Image label 2',
          required: true,
          defaultValue: 'Years Experience',
        },
      ],
    },
  ],
  labels: {
    plural: 'Four Cards Sections',
    singular: 'Four Card Section',
  },
}
