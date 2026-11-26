import type { Block, Field } from 'payload'

import { ICONS } from '@/components/Icon'
import { link } from '@/fields/link'
import { BACKGROUND } from '../common/background'
import { DEFAULT_EDITOR } from '../common/content'

export const columnFields: Field[] = [
  {
    name: 'size',
    type: 'select',
    defaultValue: 'oneThird',
    options: [
      {
        label: 'One Third',
        value: 'oneThird',
      },
      {
        label: 'One Fourth',
        value: 'oneFourth',
      },
      {
        label: 'Half',
        value: 'half',
      },
      {
        label: 'Two Thirds',
        value: 'twoThirds',
      },
      {
        label: 'Full',
        value: 'full',
      },
    ],
  },
  {
    name: 'richText',
    type: 'richText',
    editor: DEFAULT_EDITOR,
    label: false,
  },
  {
    name: 'enableLink',
    type: 'checkbox',
  },
  {
    name: 'style',
    type: 'select',
    options: [
      { label: 'Style 1', value: 'style-1' },
      { label: 'Style 2', value: 'style-2' },
      { label: 'Style 3', value: 'style-3' },
      { label: 'Style 4', value: 'style-4' },
      { label: 'Style 5', value: 'style-5' },
      { label: 'Style 6', value: 'style-6' },
      { label: 'Style 7', value: 'style-7' },
      { label: 'Style 8', value: 'style-8' },
    ],
    defaultValue: 'style-1',
  },
  {
    name: 'icon',
    type: 'select',
    label: 'Lucide icon name',
    options: Object.keys(ICONS),
    admin: {
      condition: (data, sibling) => {
        if (sibling.style === 'style-1') {
          return false
        }
        return true
      },
    },
    defaultValue: 'none',
  },
  link({
    overrides: {
      admin: {
        condition: (_data, siblingData) => {
          return Boolean(siblingData?.enableLink)
        },
      },
    },
  }),
]

export const Content: Block = {
  slug: 'content',
  interfaceName: 'ContentBlock',
  fields: [
    {
      name: 'columns',
      type: 'array',
      admin: {
        initCollapsed: true,
      },
      fields: columnFields,
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'container',
      options: ['container', 'container-v2', 'flex', 'grid-center'],
      required: true,
    },
    BACKGROUND,
  ],
}
