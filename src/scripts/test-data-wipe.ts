/**
 * The wipe before launch (src/launch/wipe.ts). Shows what would go, and deletes only with
 * --apply and the database's name typed back, once the list has been agreed.
 *
 *   pnpm test-data:wipe --keep keep.txt            shows the plan; nothing is deleted
 *   pnpm test-data:wipe --keep keep.txt --apply    deletes, after asking
 *
 * keep.txt holds the email addresses of real people to keep, one per line ("#" starts a note).
 * Without --keep, everyone listed goes. Run it with the production settings and the owner's
 * database connection typed into your own terminal (docs/LAUNCH.md), so files are deleted from the
 * production store and nowhere else.
 */
import { readFileSync } from 'node:fs'
import { createInterface } from 'node:readline/promises'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { planWipe, runWipe } from '@/launch/wipe'

const argument = (name: string) => {
  const at = process.argv.indexOf(name)
  return at === -1 ? undefined : process.argv[at + 1]
}
const keepFile = argument('--keep')
const apply = process.argv.includes('--apply')
const keep = keepFile
  ? readFileSync(keepFile, 'utf8')
      .split('\n')
      .map((line) => line.replace(/#.*/, '').trim())
      .filter(Boolean)
  : []

const payload = await getPayload({ config: configPromise })
const plan = await planWipe(payload, keep)
const database = new URL(process.env.DATABASE_URL ?? 'postgres://unknown/unknown').pathname.slice(1)

console.log(`\nDatabase: ${database}. Keeping ${plan.keep.length} address(es).\n`)
console.log(`Members to delete: ${plan.members.length}`)
for (const m of plan.members)
  console.log(
    `  ${m.email ?? '(deleted)'}  ${m.ids.join(', ') || 'no member ID'}  ${m.applications.join(', ')}`,
  )
console.log(`Members kept: ${plan.keptMembers.length}`)
for (const m of plan.keptMembers) console.log(`  ${m.email}  ${m.ids.join(', ')}`)
console.log(`Guest curators to delete: ${plan.curators.length}`)
for (const c of plan.curators) console.log(`  ${c.email ?? ''}  ${c.reference}`)
console.log(`Contact and enquiry messages to delete: ${plan.enquiries.length}`)
console.log(`Help Center tickets to delete: ${plan.helpTickets.length}`)
console.log(`Older form submissions to delete: ${plan.formSubmissions.length}`)
console.log('Rate-limit counters and unused sign-in codes are cleared too.')

if (!apply) {
  console.log('\nNothing has been deleted. Run again with --apply to delete.\n')
  process.exit(0)
}

const ask = createInterface({ input: process.stdin, output: process.stdout })
const typed = await ask.question(
  `\nThis cannot be undone. Type WIPE ${database} to delete the above: `,
)
ask.close()
if (typed.trim() !== `WIPE ${database}`) {
  console.log('Not confirmed. Nothing has been deleted.\n')
  process.exit(1)
}

const result = await runWipe(payload, plan)
console.log(
  `\nDeleted ${result.members} member(s), ${result.applications} application(s), ` +
    `${result.pictures} picture(s), ${result.enquiries} message(s), ${result.helpTickets} ` +
    `ticket(s) and ${result.formSubmissions} older form submission(s).`,
)
for (const failure of result.failed) console.log(`  Could not delete ${failure}`)
console.log('')
process.exit(result.failed.length ? 1 : 0)
