'use client'

import { Logo } from '@/components/Logo/Logo'
import { Header, Site } from '@/payload-types'
import Link from 'next/link'
import { HeaderNav } from './Nav'

interface NavbarProps {
  header: Header
  path: string
  site: Site
}
export default function HeaderV1({ header, path, site }: NavbarProps) {
  return (
    <header className="container relative z-20">
      <div className="py-8 flex justify-between">
        <Link href="/">
          <Logo loading="eager" priority="high" />
        </Link>
        <HeaderNav data={header} />
      </div>
    </header>
  )
}
