import fs from 'fs/promises'
import path from 'path'
import type { CollectionSlug, File, GlobalSlug, Payload, PayloadRequest } from 'payload'

import { contactForm as contactFormData } from './contact-form'
import { contact as contactPageData } from './contact-page'
import { home } from './home'
import { image1 } from './image-1'
import { image2 } from './image-2'
import { imageHero1 } from './image-hero-1'
import { post1 } from './post-1'
import { post2 } from './post-2'
import { post3 } from './post-3'
import { siteConfig } from '@/siteConfig'

const collections: CollectionSlug[] = [
  'categories',
  'media',
  'pages',
  'posts',
  'forms',
  'form-submissions',
  'search',
]
const globals: GlobalSlug[] = ['header', 'footer', 'site']

const categories = ['Hiring', 'News', 'Blog']

const SEED_IMAGE_FILES = [
  'image-post1.webp',
  'image-post2.webp',
  'image-post3.webp',
  'image-hero1.webp',
] as const

const MIME_MAP: Record<string, string> = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
}

async function verifyLocalSeedFiles(filenames: readonly string[]): Promise<void> {
  await Promise.all(
    filenames.map((file) => fs.access(path.resolve(process.cwd(), 'src/endpoints/seed', file))),
  )
}

async function loadLocalSeedFile(filename: string): Promise<File> {
  const fullPath = path.resolve(process.cwd(), 'src/endpoints/seed', filename)
  const data = await fs.readFile(fullPath)
  const ext = path.extname(fullPath).toLowerCase()

  return {
    name: path.basename(fullPath),
    data,
    mimetype: MIME_MAP[ext] || 'application/octet-stream',
    size: data.byteLength,
  }
}

// Next.js revalidation errors are normal when seeding the database without a server running
// i.e. running `yarn seed` locally instead of using the admin UI within an active app
// The app is not running to revalidate the pages and so the API routes are not available
// These error messages can be ignored: `Error hitting revalidate route for...`
export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('Seeding database...')

  // Fail fast if local seed images are missing before clearing collections or media on disk
  await verifyLocalSeedFiles(SEED_IMAGE_FILES)

  // we need to clear the media directory before seeding
  // as well as the collections and globals
  // this is because while `yarn seed` drops the database
  // the custom `/api/seed` endpoint does not
  payload.logger.info(`— Clearing collections and globals...`)

  // clear the database
  await Promise.all(
    globals.map((global) =>
      payload.updateGlobal({
        slug: global,
        data: {},
        depth: 0,
        context: {
          disableRevalidate: true,
        },
      }),
    ),
  )

  await Promise.all(
    collections.map((collection) => payload.db.deleteMany({ collection, req, where: {} })),
  )

  await Promise.all(
    collections
      .filter((collection) => Boolean(payload.collections[collection].config.versions))
      .map((collection) => payload.db.deleteVersions({ collection, req, where: {} })),
  )

  payload.logger.info(`— Seeding demo author and categories...`)

  await payload.delete({
    collection: 'users',
    depth: 0,
    where: {
      email: {
        equals: 'demo-author@example.com',
      },
    },
  })

  const [demoAuthor] = await Promise.all([
    payload.create({
      collection: 'users',
      data: {
        name: 'Demo Author',
        email: 'demo-author@example.com',
        password: 'password',
      },
    }),
    ...categories.map((category) =>
      payload.create({
        collection: 'categories',
        data: {
          title: category,
          slug: category,
        },
      }),
    ),
  ])

  payload.logger.info(`— Seeding media...`)

  // Clear previously uploaded files on disk so re-seeding stays deterministic without filename collisions
  const mediaDir = path.resolve(process.cwd(), 'public/media')
  await fs.mkdir(mediaDir, { recursive: true })
  const existingFiles = await fs.readdir(mediaDir)
  await Promise.all(
    existingFiles
      .filter((name) => !name.startsWith('.'))
      .map((name) => fs.rm(path.join(mediaDir, name), { recursive: true, force: true })),
  )

  const [image1Buffer, image2Buffer, image3Buffer, hero1Buffer] = await Promise.all([
    loadLocalSeedFile('image-post1.webp'),
    loadLocalSeedFile('image-post2.webp'),
    loadLocalSeedFile('image-post3.webp'),
    loadLocalSeedFile('image-hero1.webp'),
  ])

  // Create media sequentially so Payload's filename deduplicator never races
  const image1Doc = await payload.create({
    collection: 'media',
    data: image1,
    file: image1Buffer,
  })
  const image2Doc = await payload.create({
    collection: 'media',
    data: image2,
    file: image2Buffer,
  })
  const image3Doc = await payload.create({
    collection: 'media',
    data: image2,
    file: image3Buffer,
  })
  const imageHomeDoc = await payload.create({
    collection: 'media',
    data: imageHero1,
    file: hero1Buffer,
  })

  payload.logger.info(`— Seeding posts...`)

  // Do not create posts with `Promise.all` because we want the posts to be created in order
  // This way we can sort them by `createdAt` or `publishedAt` and they will be in the expected order
  const post1Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: post1({ heroImage: image1Doc, blockImage: image2Doc, author: demoAuthor }),
  })

  const post2Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: post2({ heroImage: image2Doc, blockImage: image3Doc, author: demoAuthor }),
  })

  const post3Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: {
      disableRevalidate: true,
    },
    data: post3({ heroImage: image3Doc, blockImage: image1Doc, author: demoAuthor }),
  })

  // update each post with related posts
  await payload.update({
    id: post1Doc.id,
    collection: 'posts',
    data: {
      relatedPosts: [post2Doc.id, post3Doc.id],
    },
  })
  await payload.update({
    id: post2Doc.id,
    collection: 'posts',
    data: {
      relatedPosts: [post1Doc.id, post3Doc.id],
    },
  })
  await payload.update({
    id: post3Doc.id,
    collection: 'posts',
    data: {
      relatedPosts: [post1Doc.id, post2Doc.id],
    },
  })

  payload.logger.info(`— Seeding contact form...`)

  const contactForm = await payload.create({
    collection: 'forms',
    depth: 0,
    data: contactFormData,
  })

  payload.logger.info(`— Seeding pages...`)

  await Promise.all([
    payload.create({
      collection: 'pages',
      depth: 0,
      data: home({ heroImage: imageHomeDoc, metaImage: image2Doc }),
    }),
    payload.create({
      collection: 'pages',
      depth: 0,
      data: contactPageData({ contactForm: contactForm }),
    }),
  ])

  payload.logger.info(`— Seeding globals...`)

  await Promise.all([
    payload.updateGlobal({
      slug: 'header',
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Home',
              url: '/',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'About Us',
              url: '#',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Projects',
              url: '#',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Services',
              url: '#',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Contact',
              url: '#',
            },
          },
        ],
      },
    }),
    payload.updateGlobal({
      slug: 'footer',
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Admin',
              url: '/admin',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Source Code',
              newTab: true,
              url: 'https://github.com/payloadcms/payload/tree/main/templates/website',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Payload',
              newTab: true,
              url: 'https://payloadcms.com/',
            },
          },
        ],
      },
    }),
    payload.updateGlobal({
      slug: 'site',
      data: {
        address: '123 Example Street, Example City',
        phone: '+1 555 0100',
        facebook: '#',
        instagram: '#',
        twitter: '#',
        linkedin: '#',
        title: siteConfig.name,
        description: siteConfig.description,
      },
    }),
  ])

  payload.logger.info('Seeded database successfully!')
}
