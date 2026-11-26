import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedLinkNode,
  type DefaultTypedEditorState,
} from '@payloadcms/richtext-lexical'
import {
  RichText as ConvertRichText,
  JSXConvertersFunction,
  LinkJSXConverter,
} from '@payloadcms/richtext-lexical/react'

import { CodeBlock, CodeBlockProps } from '@/blocks/Code/Component'

import { BannerBlock } from '@/blocks/Banner/Component'
import { ButtonLinkBlock } from '@/blocks/ButtonLink/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { IdSectionBlock } from '@/blocks/IdSectionBlock/Component'
import ImageWithOverlayAndContent from '@/blocks/ImageWithOverlayAndContent/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { QuoteBlock } from '@/blocks/Quote/Component'
import { SublabelBlock } from '@/blocks/Sublabel/Component'
import { TallyFormBlock } from '@/blocks/TallyForm/Component'
import type {
  BannerBlock as BannerBlockProps,
  ButtonLinkBlock as ButtonLinkBlockProps,
  CallToActionBlock as CTABlockProps,
  IdSectionBlock as IdSectionBlockProps,
  ImageWithOverlayAndContentBlock as ImageWithOverlayAndContentBlockProps,
  MediaBlock as MediaBlockProps,
  QuoteBlock as QuoteBlockProps,
  SublabelBlock as SublabelBlockProps,
  TallyFormBlock as TallyFormBlockProps,
} from '@/payload-types'
import { cn } from '@/utilities/ui'
import { textConverter } from './converters/textConverter'

type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode<
      | CTABlockProps
      | BannerBlockProps
      | CodeBlockProps
      | QuoteBlockProps
      | ImageWithOverlayAndContentBlockProps
      | ButtonLinkBlockProps
      | SublabelBlockProps
      | MediaBlockProps
      | TallyFormBlockProps
      | IdSectionBlockProps
    >

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!
  if (typeof value !== 'object') {
    throw new Error('Expected value to be an object')
  }
  const slug = value.slug
  return relationTo === 'posts' ? `/posts/${slug}` : `/${slug}`
}

const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...textConverter,
  ...LinkJSXConverter({ internalDocToHref }),
  // ...headingConverter,
  blocks: {
    banner: ({ node }) => <BannerBlock className="col-start-2 mb-4" {...node.fields} />,
    code: ({ node }) => <CodeBlock className="col-start-2" {...node.fields} />,
    cta: ({ node }) => <CallToActionBlock {...node.fields} />,
    quote: ({ node }) => <QuoteBlock {...node.fields} />,
    imageWithOverlayAndContent: ({ node }) => <ImageWithOverlayAndContent {...node.fields} />,
    buttonLink: ({ node }) => <ButtonLinkBlock {...node.fields} />,
    sublabel: ({ node }) => <SublabelBlock {...node.fields} />,
    mediaBlock: ({ node }) => <MediaBlock {...node.fields} />,
    tallyForm: ({ node }) => <TallyFormBlock {...node.fields} />,
    idSection: ({ node }) => <IdSectionBlock {...node.fields} />,
  },
})

export type RichTextProps = {
  data: DefaultTypedEditorState
  enableGutter?: boolean
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: RichTextProps) {
  const { className, enableProse = true, enableGutter = true, ...rest } = props
  return (
    <ConvertRichText
      converters={jsxConverters}
      className={cn(
        'payload-richtext',
        {
          container: enableGutter,
          'max-w-none': !enableGutter,
          'mx-auto prose md:prose-md dark:prose-invert': enableProse,
        },
        className,
      )}
      {...rest}
    />
  )
}
