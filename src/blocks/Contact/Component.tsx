'use client'
import RichText from '@/components/RichText'
import SublabelBlockV1 from '@/components/Sublabel/Block'
import type { ContactSection as Props } from '@/payload-types'
import type React from 'react'
import { RenderColumns } from '../Content/Component'
import { FormBlock } from '../Form/Component'

export const ContactBlock: React.FC<Props> = ({ content, columns, form, mapEmbed }) => {
  const firstForm = form && form.length > 0 ? form[0] : null
  return (
    <section id="contactBlock" className="pt-20 pb-10 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {content && (
          <aside className="max-w-xl mx-auto text-center">
            <RichText data={content} enableGutter={false} />
          </aside>
        )}
        <div className="flex flex-col  md:flex-row gap-4 mt-8">
          <article className="flex-1 space-y-4 md:space-y-6 px-3 md:px-0 pt-4 pb-8 md:py-0">
            <RenderColumns columns={columns} />
            {mapEmbed && mapEmbed.startsWith('http') && (
              <div className='mx-auto'>
                <iframe
                  src={mapEmbed}
                  width="600"
                  height="450"
                  className="rounded-xl w-full lg:max-w-2xl"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            )}
          </article>
          <article className="w-full max-w-lg">
            {/* @ts-ignore */}
            {firstForm && ( <FormBlock {...firstForm} blockType="formBlock" id={firstForm.id ?? 'contact-us-id'} /> )}
          </article>
        </div>
      </div>
    </section>
  )
}

export default ContactBlock
