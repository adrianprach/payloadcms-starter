import type { Block } from 'payload'
import { CONTENT } from '../common/content'
import DECORATION_FIELD from '../common/decoration'
import { SOCIAL_MEDIA } from '../common/socialLinks'

export const ProfileShowcase: Block = {
  slug: 'profileShowcase',
  interfaceName: 'ProfileShowcase',
  fields: [
    {
      name: 'picture',
      type: 'upload',
      label: 'Picture',
      relationTo: 'media',
      required: true,
    },
    DECORATION_FIELD,
    {
      name: 'ballPosition',
      type: 'select',
      label: 'Decoration position',
      options: ['left', 'right'],
      defaultValue: 'left',
    },
    { name: 'name', type: 'text', label: 'Name' },
    { name: 'position', type: 'text', label: 'Title/Position' },
    CONTENT,
    SOCIAL_MEDIA,
  ],
  labels: {
    plural: 'Profile Showcases',
    singular: 'Profile Showcase',
  },
}
