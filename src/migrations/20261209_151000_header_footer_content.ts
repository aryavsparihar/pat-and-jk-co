import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { defaultChrome } from '@/site/chrome'
import { hasSiteSettings } from '@/utilities/migrationGuards'

/**
 * The founder edits the header and footer himself from 9 December 2026 (Site settings, Header and
 * Footer tabs). Until then both were written in the code. This fills the new tabs of every
 * brand's settings with exactly what the site showed, so nothing on the site changes until he
 * changes it:
 *
 * - the six header links, and the email address at the foot of the phone menu;
 * - the flowered P above the footer, on every page;
 * - the line about the house, the social accounts and the office;
 * - the three link columns, Get in touch with the three addresses from the Contact tab and the
 *   Help Center, the privacy policy link and Back to top.
 *
 * A brand whose header links, footer columns or Get in touch lines are already filled keeps
 * them, so running it again changes nothing. It comes after the migration that adds the fields,
 * and works through Payload's API, as the Journal migration of 2 December does.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Nothing to write on an empty database (src/utilities/migrationGuards.ts)
  if (!(await hasSiteSettings(db))) return
  const { docs } = await payload.find({
    collection: 'site-settings',
    limit: 100,
    depth: 0,
    overrideAccess: true,
    pagination: false,
    req,
  })
  for (const settings of docs) {
    const chrome = defaultChrome(settings)
    const footer = settings.siteFooter
    const data = {
      siteHeader: settings.siteHeader?.links?.length ? settings.siteHeader : chrome.siteHeader,
      siteFooter: {
        ...footer,
        blurb: footer?.blurb ?? chrome.siteFooter.blurb,
        columns: footer?.columns?.length ? footer.columns : chrome.siteFooter.columns,
        contact: footer?.contact?.lines?.length ? footer.contact : chrome.siteFooter.contact,
        bottomLinks: footer?.bottomLinks?.length
          ? footer.bottomLinks
          : chrome.siteFooter.bottomLinks,
      },
    }
    await payload.update({
      collection: 'site-settings',
      id: settings.id,
      data: data as never,
      overrideAccess: true,
      context: { disableRevalidate: true },
      req,
    })
    payload.logger.info(`Header and footer written into the settings of ${settings.siteName}.`)
  }
}

/** The content stays: the previous migration's down removes the fields that hold it */
export async function down(_: MigrateDownArgs): Promise<void> {}
