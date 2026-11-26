import {JSXConverters} from "@payloadcms/richtext-lexical/react";
import {SerializedTextNode} from "@payloadcms/richtext-lexical";
import React from "react";

import {defaultColors} from '@payloadcms/richtext-lexical/client'
import type {
  StateValues,
  TextStateFeatureProps,
} from "node_modules/@payloadcms/richtext-lexical/dist/features/textState/feature.server"
import { cn } from "@/utilities/ui";

export const colorState: TextStateFeatureProps["state"] = {
  color: {
    ...defaultColors.text,
    ...defaultColors.background,
  },
  underline: {
    'dashed': {
      label: 'Dashed',
      css: {
        'text-decoration': 'underline dashed'
      }
    }
  }
}

type ExtractAllColorKeys<T> = {
  [P in keyof T]: T[P] extends StateValues ? keyof T[P] : never
}[keyof T]

export type ColorStateKeys = ExtractAllColorKeys<typeof colorState>

const IS_BOLD = 1
const IS_ITALIC = 2
const IS_STRIKETHROUGH = 4
const IS_UNDERLINE = 8
const IS_CODE = 16
const IS_SUBSCRIPT = 32
const IS_SUPERSCRIPT = 64
const IS_HIGHLIGHT = 1 << 7

const CLS = {
  "muted": "text-muted-foreground",
  "primary": "text-primary",
} as Record<string, string>

export const textConverter: JSXConverters<SerializedTextNode> = {
  text: ({node}: { node: SerializedTextNode }) => {
    let className = "";
    if (node.$) {
      className = cn(
        CLS[node.$.cls as string] as string,
        node.$.text as string
      )
    }

    let text: React.ReactNode = node.text;
    if (node.format & IS_BOLD) text = <strong className={className}>{text}</strong>
    if (node.format & IS_ITALIC) text = <em className={className}>{text}</em>
    if (node.format & IS_STRIKETHROUGH) text = <span className={className} style={{textDecoration: 'line-through'}}>{text}</span>
    if (node.format & IS_UNDERLINE) text = <span className={className} style={{textDecoration: 'underline'}}>{text}</span>
    if (node.format & IS_CODE) text = <code className={className}>{text}</code>
    if (node.format & IS_SUBSCRIPT) text = <sub className={className}>{text}</sub>
    if (node.format & IS_SUPERSCRIPT) text = <sup className={className}>{text}</sup>
    if (node['$']) text = <span className={className}>{text}</span>
    return text
  }
}
