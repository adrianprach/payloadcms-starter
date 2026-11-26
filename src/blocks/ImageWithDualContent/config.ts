import {
    FixedToolbarFeature,
    HeadingFeature,
    InlineToolbarFeature,
    lexicalEditor,
} from '@payloadcms/richtext-lexical'
import type { Block } from 'payload'

export const ImageWithDualContent: Block = {
  slug: 'imageWithDualContent',
  interfaceName: 'ImageWithDualContentBlock',
  fields: [
    {
      name: 'left',
      type: 'group',
      label: 'Left block',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Main Image',
        },
      ],
    },
    {
      label: 'Right block',
      name: 'right',
      type: 'group',
      fields: [
        {
          name: 'topContent',
          type: 'richText',
          required: true,
          label: 'Top Content',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => [
              ...rootFeatures,
              HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5'] }),
              FixedToolbarFeature(),
              InlineToolbarFeature(),
            ],
          }),
        },
        {
          name: 'bottomContent',
          type: 'richText',
          required: true,
          label: 'Bottom Content',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => [
              ...rootFeatures,
              HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4', 'h5'] }),
              FixedToolbarFeature(),
              InlineToolbarFeature(),
            ],
          }),
        },
      ],
    },
  ],
  labels: {
    plural: 'Image with dual contents',
    singular: 'Image with dual content',
  },
}
