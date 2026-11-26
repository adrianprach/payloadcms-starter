import type { Field, UploadFieldSingleValidation } from 'payload'

import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { Banner } from '@/blocks/Banner/config'
import { MediaBlock } from '@/blocks/MediaBlock/config'
import { Quote } from '@/blocks/Quote/config'
import { Sublabel } from '@/blocks/Sublabel/config'
import { TallyForm } from '@/blocks/TallyForm/config'

import { linkGroup } from '@/fields/linkGroup'
import { IdSectionBlock } from '@/blocks/IdSectionBlock/config'
import { BACKGROUND } from '@/blocks/common/background'
import { THEME } from '@/blocks/common/theme'

const fullScreenHeroTypes = ['highImpactV2', 'highImpactV3']

const heroRichTextEditor = lexicalEditor({
  features: ({ rootFeatures }) => {
    return [
      ...rootFeatures,
      HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
      FixedToolbarFeature(),
      InlineToolbarFeature(),
      BlocksFeature({
        blocks: [Banner, Quote, Sublabel, MediaBlock, TallyForm, IdSectionBlock],
      }),
    ]
  },
})

export const hero: Field = {
  name: 'hero',
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'select',
      defaultValue: 'lowImpact',
      label: 'Type',
      options: [
        {
          label: 'None',
          value: 'none',
        },
        {
          label: 'High Impact V3',
          value: 'highImpactV3',
        },
        {
          label: 'High Impact V2',
          value: 'highImpactV2',
        },
        {
          label: 'High Impact V1',
          value: 'highImpact',
        },
        {
          label: 'Medium Impact',
          value: 'mediumImpact',
        },
        {
          label: 'Low Impact',
          value: 'lowImpact',
        },
      ],
      required: true,
    },
    {
      label: 'Header theme',
      type: 'collapsible',
      fields: [BACKGROUND, THEME],
      admin: {
        condition: (_, { type = 'none' }) => !fullScreenHeroTypes.includes(type),
      },
    },
    {
      name: 'container',
      label: 'Container type',
      type: 'select',
      required: false,
      options: ['start', 'center'],
      defaultValue: 'center',
      admin: {
        condition: (_, sibling) => {
          if (sibling.type === 'lowImpact') {
            return true
          } else {
            return false
          }
        },
      },
    },
    {
      name: 'banners',
      type: 'array',
      label: 'Banners',
      minRows: 1,
      admin: {
        condition: (_, { type } = {}) => type === 'highImpactV3',
        initCollapsed: true,
      },
      fields: [
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'richText',
      type: 'richText',
      editor: heroRichTextEditor,
      label: false,
      admin: {
        condition: (_, { type } = {}) => type !== 'highImpactV3',
      },
    },
    linkGroup({
      overrides: {
        maxRows: 2,
        admin: {
          condition: (_, { type } = {}) => type !== 'highImpactV3',
        },
      },
    }),
    {
      name: 'media',
      type: 'upload',
      admin: {
        condition: (_, { type } = {}) =>
          !['lowImpact', 'none', 'highImpactV3'].includes(type),
      },
      relationTo: 'media',
      required: false,
      validate: ((value, { siblingData }) => {
        const type = (siblingData as { type?: string })?.type
        if (type && ['lowImpact', 'none', 'highImpactV3'].includes(type)) return true
        return Boolean(value) || 'Media is required for this hero type'
      }) as UploadFieldSingleValidation,
    },
  ],
  label: false,
}
