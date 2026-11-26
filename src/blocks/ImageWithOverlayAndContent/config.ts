import {
  BlocksFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import type { Block } from 'payload'
import { ButtonLink } from '../ButtonLink/config'
import { Quote } from '../Quote/config'
import { IdSectionBlock } from '../IdSectionBlock/config'

export const ImageWithOverlayAndContent: Block = {
  slug: 'imageWithOverlayAndContent',
  interfaceName: 'ImageWithOverlayAndContentBlock',
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Main Image',
    },
    {
      name: 'checklist',
      type: 'array',
      label: 'Checklist Items',
      minRows: 1,
      fields: [
        {
          name: 'item',
          type: 'text',
          required: true,
          label: 'Checklist Item',
        },
      ],
    },
    {
      name: 'sectionLabel',
      type: 'text',
      required: true,
      label: 'Section Label (e.g. \"About Us\")',
      defaultValue: 'About Us',
    },
    {
      name: 'sectionTitle',
      type: 'text',
      required: true,
      label: 'Section Title (e.g. \"Our Story\")',
      defaultValue: 'Our Story',
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Content (Headings, Subheadings, Paragraphs, etc.)',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          FixedToolbarFeature(),
          InlineToolbarFeature(),
          BlocksFeature({
            blocks: [Quote, ButtonLink, IdSectionBlock],
          }),
        ],
      }),
    },
  ],
  labels: {
    plural: 'Image with overlay and contents',
    singular: 'Image with overlay and content',
  },
}
