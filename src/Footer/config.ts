
import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
      defaultValue: 'Your company',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      required: true,
      defaultValue: 'A short description of your company.',
    },
    {
      name: 'quickLinks',
      type: 'array',
      minRows: 2,
      maxRows: 4,
      label: 'Quick links',
      fields: [
        {
          name: 'groupLabel',
          label: 'Group label',
          type: 'text',
        },
        {
          name: 'links',
          label: 'Links',
          type: 'array',
          fields: [
            link({
              appearances: false,
              overrides: {
                defaultValue: {
                  icon: "arrowRight",
                  iconPosition: "left"
                }
              }
            }),
          ],
        },
      ],
    },
    {
      name: 'pinnedLinks',
      type: 'array',
      minRows: 1,
      maxRows: 1,
      label: 'Pinned links',
      hidden: true,
      fields: [
        {
          name: 'groupLabel',
          label: 'Group label',
          type: 'text',
        },

        {
          name: 'links',
          label: 'Links',
          type: 'array',
          fields: [
            link({
              appearances: false,
            }),
          ],
        },
      ],
    },

    {
      name: 'endLinks',
      label: 'End links',
      type: 'array',
      minRows: 2,
      maxRows: 5,
      fields: [
        link({
          appearances: false,
        }),
      ],
    },
    {
      name: 'navItems',
      type: 'array',
      hidden: true,
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
