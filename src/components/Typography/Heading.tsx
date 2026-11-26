import { cn } from '@/utilities/ui'

interface TypographyProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const Heading2 = ({ className, ...props }: TypographyProps) => {
  return (
    <h2
      className={cn(
        `text-4xl font-extrabold text-foreground mt-4 mb-2 leading-tight text-balance`,
        className,
      )}
      {...props}
    />
  )
}

export const Heading3 = ({ className, ...props }: TypographyProps) => {
  return (
    <h3
      className={cn(
        `text-3xl font-extrabold text-foreground mt-4 mb-2 leading-tight text-balance`,
        className,
      )}
      {...props}
    />
  )
}

export const Heading4 = ({ className, ...props }: TypographyProps) => {
  return (
    <h4
      className={cn(
        `text-2xl font-extrabold text-foreground mb-2 leading-tight text-balance`,
        className,
      )}
      {...props}
    />
  )
}
