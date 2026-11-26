import Link from 'next/link'

import type { Footer } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { ThemeSelector } from '@/providers/Theme/ThemeSelector'

export const FooterV1 = ({ footer }: { footer: Footer }) => {
  const navItems = footer.quickLinks?.flatMap((item) => item.links)

  return (
    <footer className="mt-auto border-t border-border bg-black dark:bg-card text-white">
      <div className="container py-8 gap-8 flex flex-col md:flex-row md:justify-between">
        <Link className="flex items-center" href="/">
          <Logo className="invert" />
        </Link>

        <div className="flex flex-col-reverse items-start md:flex-row gap-4 md:items-center">
          <ThemeSelector />
          <nav className="flex flex-col md:flex-row gap-4">
            {navItems?.map((item, i) => {
              return <CMSLink className="text-white" key={i} {...item?.link} />
            })}
          </nav>
        </div>
      </div>
    </footer>
  )
}
