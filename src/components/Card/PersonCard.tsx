import Image from 'next/image'

import { CardDataKey } from './constant'

interface PersonCardProps {
  label1?: string
  label2?: string
  imageSrc?: string
  imageAlt?: string
  title?: string
  subtitle?: string
  dataKey?: string
}

export default function PersonCard({
  label1 = '15+',
  label2 = 'Years Experience',
  imageSrc = '/avatar_placeholder.png',
  imageAlt = 'placeholder',
  title = 'Mr. Johanne Soelvan',
  subtitle = 'CEO of BLOG',
  dataKey = CardDataKey.person,
}: PersonCardProps) {
  return (
    <section data-key={dataKey} className="mt-4 flex flex-row w-full items-end">
      <Image
        alt={imageAlt}
        className="w-50 h-60 object-cover"
        src={imageSrc}
        width="240"
        height="240"
      />
      <div className="flex flex-col w-60">
        <div className="relative bg-background h-auto px-8 pb-2 md:pb-4 mx-auto">
          <div className="absolute w-8 h-8 rounded-full bg-black -top-1 left-7 z-0"></div>
          <p className="relative z-10 text-primary text-6xl font-bold">{label1}</p>
          <p className="text-xs ml-2 overflow-clip w-32 font-bold">{label2}</p>
        </div>
        <div className="bg-primary text-primary-foreground md:min-h-40 md:h-full font-bold p-2 md:p-4">
          <h2 className="text-xl md:text-2xl text-balance mt-2 md:mt-4">{title}</h2>
          <p className="mt-1">{subtitle}</p>
        </div>
      </div>
    </section>
  )
}
