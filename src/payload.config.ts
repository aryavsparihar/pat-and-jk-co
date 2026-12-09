import { postgresAdapter } from '@payloadcms/db-postgres'
import { pgSequence } from '@payloadcms/db-postgres/drizzle/pg-core'
import { resendAdapter } from '@payloadcms/email-resend'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { AccessRequests } from './collections/AccessRequests'
import { Enquiries } from './collections/Enquiries'
import { HelpTickets } from './collections/HelpTickets'
import { Applications } from './collections/Applications'
import { Categories } from './collections/Categories'
import { AgreementExecutions } from './collections/AgreementExecutions'
import { KycDocuments } from './collections/KycDocuments'
import { KycRecords } from './collections/KycRecords'
import { LoginChallenges } from './collections/LoginChallenges'
import { Members } from './collections/Members'
import { MemberSessions } from './collections/MemberSessions'
import { Media } from './collections/Media'
import { Openings } from './collections/Openings'
import { Pages } from './collections/Pages'
import { People } from './collections/People'
import { PortfolioImages } from './collections/PortfolioImages'
import { RateLimits } from './collections/RateLimits'
import { Posts } from './collections/Posts'
import { SecurityEvents } from './collections/SecurityEvents'
import { SiteSettings } from './collections/SiteSettings'
import { Tenants } from './collections/Tenants'
import { Users } from './collections/Users'
import { auditTrail } from './security/audit'
import { Ventures } from './collections/Ventures'
import { VisitorCounts } from './collections/VisitorCounts'
import { loadEnv } from './env'
import { MEMBER_ID_SEQUENCE } from './members/ids'
import { reportErrorsTo } from './observability/errorAlerts'
import { MEDIA_UPLOAD_HANDLERS } from './storage/mediaPlugin'
import { wipeEndpoints } from './launch/wipeEndpoints'
import { createLogger } from './observability/logger'
import { plugins } from './plugins'
import { guardMemberAccess } from './access/memberGuard'
import { checkDatabaseRole } from './security/databaseRole'
import { isCronRequest } from './security/secrets'
import { isStaff } from './access/roles'
import { defaultLexical } from '@/fields/defaultLexical'
import { adminMessages } from '@/i18n/adminMessages'
import { putStaffSessionFirst } from './security/strategyOrder'
import { trustedOrigins } from './utilities/getURL'

// Fails fast, naming every missing or malformed variable (src/env.ts)
const env = loadEnv()

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Origins allowed to call the API with cookies: the site's URL and ALLOWED_ORIGINS, or on a
// Preview deployment its own URLs (src/utilities/getURL.ts)
const allowedOrigins = trustedOrigins()

export default buildConfig({
  // The admin panel's own messages, in the founder's wording (src/i18n/adminMessages.ts)
  i18n: { translations: adminMessages },
  admin: {
    // Both media storage plugins' upload components, so switching store is only a setting
    // (src/storage/mediaPlugin.ts)
    dependencies: MEDIA_UPLOAD_HANDLERS,
    components: {
      providers: [
        // Tells the public site's header when staff sign in or out (src/utilities/sessionHint.ts)
        '@/components/admin/SessionHintProvider#SessionHintProvider',
        // Signs out a panel nobody has touched for fifteen minutes, after asking
        '@/components/admin/IdleSignOut#IdleSignOut',
      ],
      beforeLogin: ['@/components/admin/BeforeLogin'],
      beforeDashboard: ['@/components/admin/Welcome'],
      afterNavLinks: [
        '@/components/admin/curators/CuratorsNavLink#CuratorsNavLink',
        '@/components/admin/GuideNavLink',
        '@/components/admin/WipeNavLink#WipeNavLink',
      ],
      views: {
        // Guest curators, as the founder's AdminCurators design lays them out
        curators: {
          Component: '@/components/admin/curators/CuratorsView#CuratorsView',
          path: '/curators',
          meta: { title: 'Guest curators' },
        },
        guide: {
          Component: '@/components/admin/GuideView#GuideView',
          path: '/guide',
          meta: { title: 'How to use this panel' },
        },
        // The one wipe before launch, for super admins, in their menu (src/launch/wipeEndpoints.ts)
        wipeTestData: {
          Component: '@/components/admin/WipeView#WipeView',
          path: '/wipe-test-data',
          meta: { title: 'Wipe test data' },
        },
      },
      graphics: {
        Logo: '@/components/admin/Graphics#Logo',
        Icon: '@/components/admin/Graphics#Icon',
      },
    },
    meta: {
      titleSuffix: ' | PJK Admin',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  editor: defaultLexical,
  db: postgresAdapter({
    pool: {
      connectionString: env.DATABASE_URL,
    },
    // Member IDs come from these two sequences (src/members/ids.ts). Payload does not model
    // sequences, so they ride along in the enums slot of the Drizzle schema: that is enough for
    // migrations to create them and for development push to keep them rather than drop them.
    afterSchemaInit: [
      ({ schema }) => ({
        ...schema,
        enums: {
          ...schema.enums,
          member_id_artist_seq: pgSequence(MEMBER_ID_SEQUENCE.artist, { startWith: 1 }),
          member_id_partner_seq: pgSequence(MEMBER_ID_SEQUENCE.partner, { startWith: 1 }),
          // Staff references (ST-0001), src/collections/Users
          staff_ref_seq: pgSequence('staff_ref_seq', { startWith: 1 }),
        } as unknown as typeof schema.enums,
      }),
    ],
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  // Sidebar order follows this list
  collections: [
    Pages,
    Posts,
    Categories,
    Media,
    SiteSettings,
    Ventures,
    People,
    Openings,
    VisitorCounts,
    Tenants,
    // Staff before members: Payload tries each auth collection's strategies in this order, so a
    // staff session always wins over a member cookie on the same request
    Users,
    Members,
    Applications,
    PortfolioImages,
    KycRecords,
    KycDocuments,
    AgreementExecutions,
    AccessRequests,
    HelpTickets,
    Enquiries,
    SecurityEvents,
    LoginChallenges,
    RateLimits,
    MemberSessions,
  ],
  cors: allowedOrigins,
  csrf: allowedOrigins,
  // Nothing uses GraphQL: the site reads through the Local API and the admin panel through REST.
  // Off, it is one less way in to every collection. (Its route files are deleted for the same reason.)
  graphQL: { disable: true },
  // The deepest the site ever asks for is 2. A public REST read with ?depth=10 would otherwise
  // fan out across every relationship, which is an easy way to make the database work hard.
  maxDepth: 4,
  // Server-side uploads (anything not sent straight to Blob from the browser)
  upload: { limits: { fileSize: 20_000_000 } },
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: process.env.RESEND_API_KEY,
        defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || 'noreply@pjk.co.in',
        // Always the registered trade name; EMAIL_FROM_NAME is no longer read for it
        defaultFromName: 'PAT & J.K. Co.',
      })
    : undefined,
  // JSON lines in production, with personal data redacted from every line (src/observability)
  logger: createLogger(),
  // Staff session before member session when a request carries both (src/security/strategyOrder.ts)
  // Requests the API refuses (no access, not signed in) go to the security log, so probing for
  // other people's records shows up there and in the alerts (src/security/alerts.ts). Wrong
  // passwords are logged as sign-in failures instead (src/collections/Users)
  hooks: {
    afterError: [
      async ({ error, req }) => {
        const status = (error as { status?: number }).status
        const name = (error as { name?: string }).name
        if (status !== 401 && status !== 403) return
        if (name === 'AuthenticationError' || name === 'LockedAuth') return
        const { logSecurityEvent } = await import('./security/events')
        const { requestLine } = await import('./security/refused')
        const { clientIp } = await import('./security/constants')
        const user = req.user as { id?: number; email?: string; collection?: string } | null
        await logSecurityEvent(req.payload, {
          event: 'access-refused',
          email: user?.email,
          ip: clientIp(req.headers),
          actor: user?.collection === 'users' ? (user.id ?? null) : null,
          detail: `${requestLine(req)}${user ? ` (${user.collection})` : ' (not signed in)'}`,
        })
      },
    ],
  },
  onInit: async (payload) => {
    putStaffSessionFirst(payload)
    // Server errors are kept and reported beyond the log's one hour
    reportErrorsTo(payload)
    // Never the database's owner at runtime (src/security/databaseRole.ts)
    await checkDatabaseRole(payload)
  },
  // The audit trail goes last, so it reaches every collection the other plugins add
  plugins: [...plugins, auditTrail()],
  secret: env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  // GET and POST /api/test-data-wipe: the wipe before launch, super admins only
  endpoints: wipeEndpoints,
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Staff may run the queue by hand from the admin panel
        if (isStaff(req.user)) return true

        // Otherwise only Vercel Cron, with the secret, compared in constant time
        return isCronRequest(req.headers)
      },
    },
    tasks: [],
  },
}).then(
  // After Payload has added its own collections, so the guard covers those too: a signed-in
  // member never gets more than a visitor anywhere (src/access/memberGuard.ts)
  guardMemberAccess,
)
