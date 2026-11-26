/**
 * Utility functions for UI components automatically added by ShadCN and used in a few of our frontend components and blocks.
 *
 * Other functions may be exported from here in the future or by installing other shadcn components.
 */

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export const getImageProps = (media: any) => {
    if (!media) return { src: '', alt: '' }
    // If media is an object with url and alt, use those
    if (typeof media === 'object') {
      return {
        src: media.url || media.src || '',
        alt: media.alt || media.filename || 'Not defined',
      }
    }
    // Fallback
    return { src: '', alt: 'Not defined' }
  }
