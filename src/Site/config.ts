import { Content } from '@/blocks/Content/config'
import { internalLink } from '@/fields/internalLink'
import { GlobalConfig } from 'payload'
import { revalidateSite } from './hooks/revalidateSite'
import { SOCIAL_MEDIA } from '@/blocks/common/socialLinks'
export const Site: GlobalConfig = {
  slug: 'site',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      label: "Site title",
      type: 'text',
    },
    {
      name: 'description',
      label: "Site description",
      type: 'textarea',
    },
    {
      name: 'favicon',
      type: "upload",
      label: "Favicon",
      relationTo: 'media',
      required: false,
    },
    {
      name: 'logo',
      type: "upload",
      label: "Logo",
      relationTo: 'media',
      required: false,
    },
    {
      name: 'address',
      type: 'textarea',
    },
    {
      label: 'Announcement',
      type: 'collapsible',
      hidden: true,
      fields: [
        {
          name: 'Components',
          type: 'blocks',
          blocks: [Content],
        },
        {
          label: 'Display on',
          name: 'display',
          type: 'array',
          fields: [internalLink()],
        },
      ],
    },
    SOCIAL_MEDIA
  ],
  hooks: {
    afterChange: [revalidateSite],
  },
}
