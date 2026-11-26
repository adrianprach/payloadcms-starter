
import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

import type { Header, Site } from '@/payload-types'

export async function Header() {
  const headerData: Header = await getCachedGlobal('header', 1)()
  const siteData: Site = await getCachedGlobal('site', 1)()

  return <HeaderClient header={headerData} site={siteData} />
}
