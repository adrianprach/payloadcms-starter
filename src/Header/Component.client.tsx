
'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header, Site } from '@/payload-types'

import HeaderV1 from '@/Header/HeaderV1'
import HeaderV2 from './HeaderV2'

interface HeaderClientProps {
  header: Header
  site: Site
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ header, site }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  // useEffect(() => {
  //   if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [headerTheme])

  return <HeaderV2 header={header} path={pathname} site={site} />
}
