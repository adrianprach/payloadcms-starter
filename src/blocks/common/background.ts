import { Field } from "payload";

export const BACKGROUND = {
  name: 'background',
  label: 'Background',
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
