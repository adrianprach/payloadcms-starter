
import { getCachedGlobal } from '@/utilities/getGlobals'

import type { Footer, Site } from '@/payload-types'

import { FooterV2 } from './FooterV2'

export async function Footer() {
  const footerData = (await getCachedGlobal('footer', 1)()) as Footer
   const siteData: Site = await getCachedGlobal('site', 1)()

  return <FooterV2 site={siteData} footer={footerData} />
}
