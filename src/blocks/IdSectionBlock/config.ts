import type { Block } from 'payload'
import { BACKGROUND } from '../common/background'
import { THEME } from '../common/theme'

const vhOptions = [
  'auto',
  '100vh',
  '90vh',
  '80vh',
  '70vh',
  '60vh',
  '50vh',
  '40vh',
  '30vh',
  '20vh',
  '10vh',
  '5vh',
  '2vh',
  '1vh',
  '0vh',
]
const vwOptions = [
  'auto',
  '100vw',
  '90vw',
  '80vw',
  '70vw',
  '60vw',
  '50vw',
  '40vw',
  '30vw',
  '20vw',
  '10vw',
  '5vw',
  '2vw',
  '1vw',
  '0vw',
]

export const IdSectionBlock: Block = {
  slug: 'idSection',
  interfaceName: 'IdSectionBlock',
  fields: [
    {
      name: 'content',
      type: 'text',
      label: 'Content (ID)',
      required: true,
    },
    {
      type: 'collapsible',
      label: 'Advanced Settings',
      fields: [
        THEME,
        BACKGROUND,
        {
          name: 'height',
          type: 'select',
          label: 'Height',
          options: vhOptions,
          defaultValue: 'auto',
        },
        {
          name: 'width',
          type: 'select',
          label: 'Width',
          options: vwOptions,
          defaultValue: 'auto',
        },
      ],
    },
  ],
  labels: {
    plural: 'Id Sections',
    singular: 'Id Section',
  },
}
