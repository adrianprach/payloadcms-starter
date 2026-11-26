import type { Block } from 'payload'

export const Sublabel: Block = {
  slug: 'sublabel',
  interfaceName: 'SublabelBlock',
  fields: [
    { name: 'label', type: 'text', required: true },
    {
      name: 'layout',
      type: 'select',
      options: ['left', 'center'],
      defaultValue: 'left',
      required: true,
    },
  ],
  labels: {
    plural: 'Sublabels',
    singular: 'Sublabel',
  },
}
