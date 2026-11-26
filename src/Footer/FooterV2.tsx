import type { Footer, Site } from '@/payload-types'

import Icon from '@/components/Icon'
import { CMSLink, CMSLinkType, getLinkHref } from '@/components/Link'
import { SocialMediaLinks } from '@/components/SocialMediaLinks'
import { cn } from '@/utilities/ui'

const NavLink = ({ props }: { props: CMSLinkType }) => {
  const { label, newTab, icon } = props
  const href = getLinkHref(props)

  if (!href) return null

  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  return (
    <a
      href={href}
      {...newTabProps}
      className={cn(`
        text-muted-foreground
        focus:text-primary
        hover:text-foreground
        `)}
    >
      {icon && icon != 'none' && (
        <span className="">
          <Icon name={icon} className="inline mr-2 text-muted" />
        </span>
      )}
      {label}
    </a>
  )
}

export const FooterV2 = ({ footer, site }: { footer: Footer, site: Site }) => {

  return (
    <footer data-theme="dark" className="bg-linear-to-tr from-background to-accent text-foreground pt-16 pb-8">
      <article className={cn('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8')}>
        <section className="flex flex-col gap-8 lg:flex-row justify-between">
          <aside className="lg:col-span-1">
            <h3 className="text-xl mb-4">{footer.title}</h3>
            <p className="text-sm mb-8">{footer.description}</p>
            <SocialMediaLinks props={site} />
          </aside>
          <aside className='flex flex-col md:flex-row gap-14'>
          {footer.quickLinks?.map((quickLink, quickLinkIndex) => (
            <div className="" key={`quicklink-${quickLinkIndex}`}>
              <h4 className="mb-4">{quickLink.groupLabel}</h4>
              <ul className="space-y-2">
                {quickLink.links?.map((item, linkIndex) => (
                  <li key={`q-${quickLinkIndex}-link-${linkIndex}`} className="w-full text-sm">
                    <NavLink props={item.link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          </aside>
        </section>

        <div className="mt-20 text-sm pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          {footer.endLinks?.map((item, itemIndex) => (
            <CMSLink key={itemIndex} {...item.link} className="mr-4" />
          ))}
        </div>
      </article>
    </footer>
  )
}
