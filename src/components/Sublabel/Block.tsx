import { cn } from '@/utilities/ui'

const LAYOUT_CLASSES = {
  left: '',
  center: 'lg:flex lg:flex-row lg:justify-center mx-auto',
}

interface SublabelProps {
  layout?: 'left' | 'center'
  label: string
  className?: string
  innerClassName?: string
}
export default function SublabelBlockV1({ layout = "left", label, className, innerClassName }: SublabelProps) {
  const id = "sl-" + label?.split(" ").join("-").toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
  return (
    <div id={id} className={cn('group hover:bg-primary hover:text-primary-foreground flex mb-2 border rounded-full py-2 pr-4 border-primary/30 w-fit', LAYOUT_CLASSES[layout], className)}>
      <div className='bg-primary/10 group-hover:bg-background/80 rounded-xl p-2 w-fit mx-2 scale-75'>
        <div className='bg-primary group-hover:bg-foreground rounded-full size-3'></div>
      </div>
      <span className={cn("text-foreground group-hover:text-primary-foreground font-semibold text-xl w-fit", innerClassName)}>
        {label}
      </span>
    </div>
  )
}
