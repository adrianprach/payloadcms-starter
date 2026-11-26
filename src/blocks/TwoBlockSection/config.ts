import type { Block } from 'payload'

export const TwoBlockSection: Block = {
  slug: 'twoblocks',
  interfaceName: 'TwoBlockSectionBlock',
  fields: [
    {
      name: 'first',
      type: 'group',
      label: 'First block',
      fields: [
        { name: 'label', type: 'text', required: true, defaultValue: 'Our Service' },
        { name: 'title', type: 'text', required: true, defaultValue: 'Our Projects' },
        { name: 'description', type: 'textarea', required: true, defaultValue: 'A short description of this section.' },
        {
          name: 'projects',
          type: 'array',
          label: 'Projects',
          minRows: 3,
          maxRows: 3,
          required: true,
          fields: [
            { name: 'label', type: 'text', required: true, defaultValue: 'Our Service' },
            { name: 'title', type: 'text', required: true, defaultValue: 'Our Projects' },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
              label: 'Main Image',
            },
          ],
        },
      ],
    },
    {
      name: 'mid',
      type: 'group',
      fields: [
        { name: 'label1', label: 'Label 1', type: 'text', required: true, defaultValue: '99+' },
        {
          name: 'sublabel1',
          label: 'Sublabel 1',
          type: 'text',
          required: true,
          defaultValue: 'Project Done',
        },
        { name: 'label2', label: 'Label 2', type: 'text', required: true, defaultValue: '99+' },
        {
          name: 'sublabel2',
          label: 'Sublabel 2',
          type: 'text',
          required: true,
          defaultValue: 'Project Done',
        },
        { name: 'label3', label: 'Label 3', type: 'text', required: true, defaultValue: '99+' },
        {
          name: 'sublabel3',
          label: 'Sublabel 3',
          type: 'text',
          required: true,
          defaultValue: 'Project Done',
        },
        {
          name: 'tagline',
          label: 'Tagline',
          type: 'text',
        },
      ],
    },
    {
      name: 'last',
      type: 'group',
      fields: [
        { name: 'label', type: 'text', required: true, defaultValue: 'Our Service' },
        {
          name: 'title',
          type: 'text',
          required: true,
          defaultValue: 'Meet the team',
        },
        {
          name: 'url',
          label: 'Action Url',
          type: 'text',
        },
        {
          name: "actionLabel",
          label: "Action Label",
          type: "text",
          defaultValue: "View All",
          required: true,
        },
        {
          name: 'employee',
          type: 'array',
          label: 'Employee',
          minRows: 4,
          maxRows: 4,
          required: true,
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
              label: 'Main Image',
            },
            { name: 'label', type: 'text', required: true, defaultValue: 'Our Service' },
            {
              name: 'title',
              type: 'text',
              required: true,
              defaultValue: 'Jane Doe',
            },
          ],
        },
      ],
    },
  ],
  labels: {
    plural: 'Two blocks',
    singular: 'Two block',
  }
}
