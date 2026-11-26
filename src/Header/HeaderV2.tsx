'use client'

import { Button, buttonVariants } from '@/components/ui/button'
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from '@/components/ui/navigation-menu'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Header, Site } from '@/payload-types'
import { cn, getImageProps } from '@/utilities/ui'
import { SearchIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo } from 'react'

import { groupNavItems } from './groupNavItems'
import { NavItemsList } from './NavItemsList'
import { SearchNavLink } from './SearchNavLink'
import { HEADER_DATA_THEME, headerNavPortaledSurfaceClassName } from './navStyles'

interface NavbarProps {
  header: Header
  path: string
  site: Site
}

export default function HeaderV2({ header, path, site }: NavbarProps) {
  const navEntries = useMemo(() => groupNavItems(header?.navItems || []), [header?.navItems])
  const { src, alt } = getImageProps(site.logo)

  return (
    <header className="z-20 h-14 md:h-16 relative" data-theme={HEADER_DATA_THEME}>
      <div className="flex justify-between gap-4 px-4 md:px-6 lg:px-[10vw]">
        <div className="flex gap-2">
          <div className="flex items-center py-1">
            {src ? (
              <Link href="/" className="">
                <Image
                  src={src}
                  alt={alt}
                  className="size-12 md:size-14"
                  width={200}
                  height={200}
                />
              </Link>
            ) : (
              <Link href="/" className="flex items-center gap-2 text-xl font-semibold text-nowrap">
                {site.title}
              </Link>
            )}
          </div>
        </div>

        <div className="flex items-center md:hidden">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                className="group size-10 text-foreground hover:text-primary transition-colors cursor-pointer"
                variant="ghost"
                size="icon"
              >
                <svg
                  className="pointer-events-none"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 12L20 12"
                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-315"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-135"
                  />
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              data-theme={HEADER_DATA_THEME}
              className={cn('w-screen px-2 md:hidden', headerNavPortaledSurfaceClassName)}
            >
              <NavigationMenu className="max-w-none *:w-full">
                <NavigationMenuList className="flex-col items-start gap-3">
                  <NavItemsList entries={navEntries} path={path} isMobile />

                  <NavigationMenuItem className="w-full">
                    <SearchNavLink path={path} />
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex items-center gap-4 lg:mr-[8vw] max-md:hidden">
          <NavigationMenu viewport={false} className="h-full *:h-full">
            <NavigationMenuList className="h-full gap-8">
              <NavItemsList entries={navEntries} path={path} />
            </NavigationMenuList>
          </NavigationMenu>
          <Link
            href="/search"
            className={buttonVariants({
              size: 'icon',
              variant: path === '/search' ? 'default' : 'ghost',
              className: 'hover:text-primary text-foreground',
            })}
          >
            <SearchIcon className="size-5" />
          </Link>
        </div>
      </div>
    </header>
  )
}
