import { getClientSideURL } from '@/utilities/getURL'

/**
 * Processes media resource URL to ensure proper formatting
 * @param url The original URL from the resource
 * @param cacheTag Optional cache tag to append to the URL
 * @returns Properly formatted URL with cache tag if provided
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  if (cacheTag && cacheTag !== '') {
    cacheTag = encodeURIComponent(cacheTag)
  }

  // Check if URL already has http/https protocol
  if (url.startsWith('http://') || url.startsWith('https://')) {
    const result = cacheTag ? `${url}?${cacheTag}` : url
    // console.log("L19: Return with " + result)
    return result;
  }

  // Otherwise prepend client-side URL
  const baseUrl = getClientSideURL()
  const result = cacheTag ? `${baseUrl}${url}?${cacheTag}` : `${baseUrl}${url}`
  // console.log("L26: Return with " + result)
  return result;
}
