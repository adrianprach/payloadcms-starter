import type { Block } from 'payload'

export const TallyForm: Block = {
  slug: 'tallyForm',
  interfaceName: 'TallyFormBlock',
  fields: [
    {
      name: 'tallyLink',
      type: 'textarea',
      label: 'Embedded link from tally',
      required: true,
      admin: {
        description:
          'Tally embed URL, e.g. https://tally.so/embed/<form-id>?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1',
      },
    },
    {
      name: 'iframeProps',
      type: 'json',
      label: 'Iframe props',
      required: false,
      defaultValue: {
        width: '100%',
        height: '500',
        frameBorder: '0',
        marginHeight: '0',
        marginWidth: '0',
        title: 'Tally Form',
        style: { maxWidth: '100%', border: 'none' },
        allowTransparency: 'true',
        allowFullScreen: 'true',
      },
    },
  ],
  labels: {
    plural: 'Tally forms',
    singular: 'Tally form',
  },
}
