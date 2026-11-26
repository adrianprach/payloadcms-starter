import {
  AlignFeature,
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
  OrderedListFeature,
  StrikethroughFeature,
  SubscriptFeature,
  SuperscriptFeature,
  TextStateFeature,
  UnorderedListFeature,
} from '@payloadcms/richtext-lexical'
import { Field } from 'payload'
import { Banner } from '../Banner/config'
import { IdSectionBlock } from '../IdSectionBlock/config'
import { MediaBlock } from '../MediaBlock/config'
import { Quote } from '../Quote/config'
import { Sublabel } from '../Sublabel/config'

export const DEFAULT_EDITOR = lexicalEditor({
  features: ({ rootFeatures }) => {
    return [
      ...rootFeatures,
      FixedToolbarFeature(),
      TextStateFeature({
        state: {
          text: {
            'text-xs': {
              label: 'Extra Small',
              css: {
                'font-size': '0.875rem',
              },
            },
            'text-sm': {
              label: 'Small',
              css: {
                'font-size': '1rem',
              },
            },
            'text-md': {
              label: 'Medium',
              css: {
                'font-size': '1.125rem',
              },
            },
            'text-lg': {
              label: 'Large',
              css: {
                'font-size': '1.25rem',
              },
            },
            'text-xl': {
              label: 'Extra Large',
              css: {
                'font-size': '1.5rem',
              },
            },
            'text-2xl': {
              label: '2x Large',
              css: {
                'font-size': '1.875rem',
              },
            },
            'text-3xl': {
              label: '3x Large',
              css: {
                'font-size': '2.25rem',
              },
            },
            'text-4xl': {
              label: '4x Large',
              css: {
                'font-size': '3rem',
              },
            },
            'text-5xl': {
              label: '5x Large',
              css: {
                'font-size': '3.75rem',
              },
            },
          },
          cls: {
            muted: {
              label: 'Muted',
              css: {
                opacity: '0.5',
              },
            },
            primary: {
              label: 'Primary',
              css: {
                color: 'red',
              },
            }
          },
        },
      }),
      InlineToolbarFeature(),
      HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }),
      InlineToolbarFeature(),
      OrderedListFeature(),
      UnorderedListFeature(),
      AlignFeature(),
      SuperscriptFeature(),
      SubscriptFeature(),
      StrikethroughFeature(),
      HorizontalRuleFeature(),
      BlocksFeature({
        blocks: [Sublabel, IdSectionBlock, MediaBlock, Banner, Quote],
      }),
    ]
  },
})

export const CONTENT = {
  name: 'content',
  type: 'richText',
  editor: DEFAULT_EDITOR,
  label: false,
} as Field
