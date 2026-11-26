import { Field } from 'payload'

const DECORATION_FIELD = {
  name: 'decorationColor',
  label: 'Decoration Color',
  type: 'select',
  required: false,
  options: [
    'bg-background',
    'bg-transparent',
    'bg-accent',
    'bg-primary',
    'bg-secondary',
    'bg-gray-50',
  ],
  defaultValue: 'bg-background',
} as Field

export default DECORATION_FIELD
