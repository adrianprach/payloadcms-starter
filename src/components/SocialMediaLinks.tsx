import { Button } from '@/components/ui/button'
import {
  Facebook,
  Hash,
  Instagram,
  Linkedin,
  MessageCircle,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react'
import Link from 'next/link'
import { ReactNode } from 'react'

type Props = {
  facebook?: string | null
  instagram?: string | null
  twitter?: string | null
  linkedin?: string | null
  youtube?: string | null
  mastodon?: string | null
  phone?: string | null
  other?: string | null
}

export const SocialMediaLinks = ({ props }: { props: Props }) => {
  const socialMediaLinks = [
    { key: 'facebook', href: props.facebook, icon: <Facebook className="size-5" /> },
    { key: 'instagram', href: props.instagram, icon: <Instagram className="size-5" /> },
    { key: 'twitter', href: props.twitter, icon: <Twitter className="size-5" /> },
    { key: 'linkedin', href: props.linkedin, icon: <Linkedin className="size-5" /> },
    { key: 'youtube', href: props.youtube, icon: <Youtube className="size-5" /> },
    { key: 'mastodon', href: props.mastodon, icon: <Hash className="size-5" /> },
    { key: 'phone', href: props.phone, icon: <Phone className="size-5" /> },
    { key: 'other', href: props.other, icon: <MessageCircle className="size-5" /> },
  ]

  const validLinks = socialMediaLinks.filter(({ href }) => href)

  if (validLinks.length === 0) return null

  const SocialMediaButton = ({ href, icon }: { href: string; icon: ReactNode }) => (
    <Button
      asChild
      size={'icon'}
      className="size-9 p-1 rounded-full bg-foreground/10 text-foreground hover:text-primary-foreground"
    >
      <Link href={href} target="_blank">
        {icon}
      </Link>
    </Button>
  )

  return (
    <div className="flex gap-3 mt-4">
      {validLinks.map(
        ({ key, href, icon }) => href && <SocialMediaButton key={key} href={href} icon={icon} />,
      )}
    </div>
  )
}
