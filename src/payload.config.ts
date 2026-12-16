import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { ru } from '@payloadcms/translations/languages/ru'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Settings } from './collections/Settings'
import { HomeContent } from './globals/HomeContent'
import { GalleryContent } from './globals/GalleryContent'
import { Events } from './collections/Events'
import { MenuCategories } from './collections/MenuCategories'
import { GalleryVideos } from './collections/GalleryVideos'
import { GalleryReports } from './collections/GalleryReports'
import { Media } from './collections/Media'
import { DEFAULT_LOCALE, LOCALE_LABELS, LOCALES } from './i18n/config'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const rootDir = path.resolve(dirname, '..')

type SharpDependency = NonNullable<Parameters<typeof buildConfig>[0]['sharp']>

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: rootDir,
    },
  },
  // Интерфейс админки — только на русском, переводы из @payloadcms/translations.
  i18n: {
    supportedLanguages: { ru },
    fallbackLanguage: DEFAULT_LOCALE,
  },
  collections: [Users, Events, MenuCategories, GalleryVideos, GalleryReports, Media],
  globals: [Settings, HomeContent, GalleryContent],
  editor: lexicalEditor(),
  localization: {
    locales: LOCALES.map((code) => ({ code, label: LOCALE_LABELS[code] })),
    defaultLocale: DEFAULT_LOCALE,
    fallback: true,
  },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    migrationDir: path.resolve(rootDir, 'db/migrations'),
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      // Ограничиваем число соединений на процесс: параллельные воркеры сборки
      // иначе упираются в лимит пулера Neon и получают обрывы соединений.
      max: 4,
      idleTimeoutMillis: 15_000,
      connectionTimeoutMillis: 30_000,
    },
    push: process.env.DATABASE_PUSH === 'true',
  }),
  sharp: sharp as unknown as SharpDependency,
  plugins: [
    vercelBlobStorage({
      collections: {
        media: {
          disablePayloadAccessControl: true,
        },
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
