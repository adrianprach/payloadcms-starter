import { Field } from "payload";

export const SOCIAL_MEDIA =  {
    label: 'Social Media',
    type: 'collapsible',
    fields: [
      {
        name: 'facebook',
        type: 'text',
      },
      {
        name: 'instagram',
        type: 'text',
      },
      {
        name: 'twitter',
        type: 'text',
      },
      {
        name: 'youtube',
        type: 'text',
      },
      {
        name: 'linkedin',
        type: 'text',
      },
      {
        name: 'mastodon',
        type: 'text',
      },
      {
        name: 'phone',
        type: 'text',
      },
      {
        name: 'other',
        type: 'text',
      },
    ],
  } as Field
