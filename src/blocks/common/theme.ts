import { Field } from "payload";

export const THEME = {
  name: 'theme',
  label: 'Theme',
  type: 'select',
  required: false,
  options: [
    'dark',
    'light',
    'none'
  ],
  defaultValue: 'none',
  } as Field
