
import React from 'react'

import { CardPostData } from '@/components/Card'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { CollectionArchiveV1 } from './CollectionArchiveV1'
import { CollectionArchiveV2 } from './CollectionArchiveV2'

export type CollectionArchiveProps = {
  id?: string
  posts: CardPostData[]
  style?: string | null
  introContent?: DefaultTypedEditorState
  background?: string | null
}

export const CollectionArchive: React.FC<CollectionArchiveProps> = (props) => {
  const { style } = props

  switch (style) {
    case 'style-2':
      return <CollectionArchiveV2 {...props} />
    default:
      return <CollectionArchiveV1 {...props} />
  }
}
