
import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { FourCardBlock } from './FourCard/Component'
import ImageWithDualContentBlock from './ImageWithDualContent/Component'
import { ImageWithOverlayAndContentBlock } from './ImageWithOverlayAndContent/Component'
import { QuoteBlock } from './Quote/Component'
import { TestimonialBlock } from './Testimonial/Component'
import TwoSectionBlock from './TwoBlockSection/Component'
import { MediaBlock } from './MediaBlock/Component'
import { TallyFormBlock } from './TallyForm/Component'
import { ContentColumnsBlock } from './ContentColumns/Component'
import { ContactBlock } from './Contact/Component'
import { BannerBlock } from './Banner/Component'
import { ButtonLinkBlock } from './ButtonLink/Component'
import { CodeBlock } from './Code/Component'
import { IdSectionBlock } from './IdSectionBlock/Component'
import { SublabelBlock } from './Sublabel/Component'
import ProfileShowcase from './ProfileShowcase/Component'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  quote: QuoteBlock,
  imageWithOverlayAndContent: ImageWithOverlayAndContentBlock,
  testimonial: TestimonialBlock,
  fourCard: FourCardBlock,
  twoblocks: TwoSectionBlock,
  imageWithDualContent: ImageWithDualContentBlock,
  mediaBlock: MediaBlock,
  tallyForm: TallyFormBlock,
  contentColumns: ContentColumnsBlock,
  contactSection: ContactBlock,
  banner: BannerBlock,
  buttonLink: ButtonLinkBlock,
  code: CodeBlock,
  idSection: IdSectionBlock,
  sublabel: SublabelBlock,
  profileShowcase: ProfileShowcase
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return ( <section data-block-type={blockType} key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </section>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
