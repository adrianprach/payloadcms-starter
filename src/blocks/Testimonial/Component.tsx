'use client'
import type { TestimonialBlock as TestimonialBlockProps } from '@/payload-types'
import { getImageProps } from '@/utilities/ui'
import Image from 'next/image'
import type React from 'react'

export const TestimonialBlock: React.FC<TestimonialBlockProps> = ({ companies = [], label }) => {
  if (companies == null) {
    return
  }
  const duplicatedCompanies = [...companies, ...companies, ...companies, ...companies]

  return (
    <div className="bg-background py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          {/* Left side - Text with accent line - Reduced width */}
          <div className="flex items-center gap-6 flex-1 max-w-lg">
            <div className="w-28 md:w-32 lg:w-40 h-1 bg-green-400"></div>
            <div>
              <h2 className="text-lg md:text-2xl font-bold text-gray-900 leading-tight text-balance">
                {label}
              </h2>
            </div>
          </div>

          {/* Right side - Company logos with infinite scroll - Wider */}
          <div className="relative shrink-0 w-full md:w-auto">
            <div className="w-full md:w-[560px] overflow-hidden">
              <div
                className="flex gap-8 animate-scroll"
                style={
                  {
                    '--scroll-distance': `-${companies.length * 192}px`,
                    '--scroll-duration': `${companies.length * 5}s`,
                    '--scroll-steps': companies.length,
                  } as React.CSSProperties
                }
              >
                {duplicatedCompanies.map((company, index) => {
                  const { src: imageSrc, alt: imageAlt } = getImageProps(company.image)
                  return (
                    <div key={index} className="flex items-center gap-3 shrink-0 w-40">
                      {imageSrc && (
                        <Image
                          src={imageSrc}
                          alt={imageAlt || `${company.title} logo`}
                          className="w-16 h-16 rounded-full shrink-0 object-cover"
                          width={64}
                          height={64}
                        />
                      )}
                      <div>
                        <div className="font-semibold text-gray-900 text-sm whitespace-nowrap">
                          {company.title}
                        </div>
                        <div className="text-gray-600 text-xs text-balance w-20">
                          {company.subtitle}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0%,
          8.33% {
            transform: translateX(0);
          }
          16.67%,
          25% {
            transform: translateX(-192px);
          }
          33.33%,
          41.67% {
            transform: translateX(-384px);
          }
          50%,
          58.33% {
            transform: translateX(-576px);
          }
          66.67%,
          75% {
            transform: translateX(-768px);
          }
          83.33%,
          91.67% {
            transform: translateX(-960px);
          }
          100% {
            transform: translateX(-1152px);
          }
        }

        .animate-scroll {
          animation: scroll var(--scroll-duration) ease-in-out infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}

export default TestimonialBlock
