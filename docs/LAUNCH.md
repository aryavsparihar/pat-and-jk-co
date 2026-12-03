# Launch checklist

Phulhaar's applications open on **8 November 2026**. Everything here should be done by
**30 October**, so the last week is spare. Work from the top: the early items take other people's
time.

Each item says where to do it and how to tell it is done. Tick it here in a pull request, so the
history shows who did what and when. This list replaces "What needs doing by hand" in
[AUDIT.md](AUDIT.md).

## 1. Legal and records

These need a lawyer or a CA, so start them first.

- [ ] **Privacy notice.** A lawyer reviews [PRIVACY_DRAFT.md](PRIVACY_DRAFT.md) against the DPDP
      Act 2023 and Rules and resolves every **[confirm]**: the privacy contact address, the
      registered office, the offline-verification wording, data stored outside India, how long
      enquiries and declined applications are kept, the response time, and the date.
- [ ] **Publish it.** Paste the approved text into **Pages → Privacy policy** in the admin. Then
      raise `PRIVACY_NOTICE_VERSION` in `src/members/application.ts` (now `2026-10`) in a pull
      request, so consent given under the old text stays recorded against it.
- [ ] **Aadhaar wording.** The lawyer approves what the application says about Aadhaar: masked
      e-Aadhaar only, never the full number, and another ID as an equal choice.
- [ ] **The identity photo.** The lawyer approves asking artists for a photo of their face holding
      a handwritten code, their name and date of birth, taken in the page or uploaded, and a PAN
      card photo with the face visible, and the wording around both ([KYC.md](KYC.md)).
- [ ] **The map pin.** The lawyer approves the privacy notice's note that opening the optional map
      lets OpenStreetMap's servers see the artist's internet address (and Esri's or OpenTopoMap's,
      if they choose Satellite or Terrain), and that the town they typed is sent to OpenStreetMap's
      place search to open the map there.
- [ ] **Esri's satellite pictures.** The OpenStreetMap map's Satellite view uses Esri's World
      Imagery without an account. Esri's terms expect an ArcGIS account for its basemaps, even
      free ones; create the free ArcGIS Location Platform account and send the key through Vercel,
      or ask for Satellite to be taken off the OpenStreetMap map. Google's map, once its key is
      set, has its own Satellite view and is unaffected.
- [ ] **Artists' Terms & Conditions.** The lawyer approves the PDF; upload it in **Site settings →
      Applications → Artists' Terms & Conditions**. Until it is there, artists are not asked to
      agree to any terms.
- [ ] **Partner/Trade Program agreement.** The founder supplies the text and the lawyer approves
      it; paste it in **Site settings → Applications → Partner/Trade Program agreement** with a
      version (ADMIN_GUIDE.md). **Until it is there, no partner application can be sent.**
- [ ] **The partner identity photo.** The lawyer approves asking partners, as artists, for a photo
      of their face holding a paper with a code and their name.
- [ ] **Approved artists' KYC.** A CA confirms how many years after the last payment it must be
      kept. Put the number in [KYC.md](KYC.md) ("Retention") and in the privacy notice. Until a
      reviewer sets a legal hold, nothing about an approved artist is deleted automatically.

## 2. Services

- [ ] **Production database string is pooled.** Vercel → Settings → Environment Variables →
      `DATABASE_URL` (Production): the host contains `-pooler`.
- [ ] **Previews have their own database.** `DATABASE_URL` for Preview is the Neon `preview`
      branch, and `MIGRATE_ON_PREVIEW=1` is set for Preview only.
- [ ] **Turnstile.** Production has the real keys, Preview has Cloudflare's test keys. Production
      refuses to start with the test keys, so a successful deploy proves this. After the Turnstile
      pull request is merged, request a sign-in code and send a contact message on pjk.co.in.
- [x] **Firewall rate limit** published (4 October 2026): POSTs to the code, application, KYC,
      picture and form endpoints, 100 per 60 seconds per IP ([SECURITY.md](SECURITY.md)).
- [ ] **`PAYLOAD_SECRET` is 32 characters or more.** The logs warn once per cold start while it is
      24. Replace it with `openssl rand -hex 32`. Everyone signed in signs in again; nothing else
      changes.
- [ ] **The weekly KYC purge runs.** Vercel → Crons shows `/next/cron/kyc-purge` succeeding on
      Mondays at 02:00 UTC.
- [ ] **Payload is current.** The upgrade to 3.90.2 (a security release) is merged.
- [ ] **Google Maps (optional).** Two keys, restricted and capped, as in
      [SETUP.md](SETUP.md#google-maps). Until they are in Vercel the map is OpenStreetMap's.
      Done when a preview's address step shows Google's map with address search.
- [ ] **The site runs as its own database role.** After the security pull request is deployed,
      follow [SETUP.md](SETUP.md#database-roles): create `pjk_app` in Neon on `main` and on
      `preview`, set `DATABASE_URL_MIGRATE` (owner) and `DATABASE_URL` (`pjk_app`, pooled) in
      Vercel for Production and Preview, with `sslmode=verify-full`, and redeploy. Done when
      `/api/health` says `ok` and the logs no longer warn that the site is connected as the owner.
- [x] **Unused variables removed: not possible, harmless** (14 October 2026).
      `BLOB_WEBHOOK_PUBLIC_KEY` and `KYC_WEBHOOK_PUBLIC_KEY` belong to the two Blob store
      connections; Vercel manages them, and removing them would disconnect the stores. They are
      public keys that nothing reads, so they stay. The boot check and CI ignore them, and a test
      keeps it that way.
- [ ] **Nothing goes live without its checks.** GitHub ruleset and Vercel Deployment Checks, as in
      [SECURITY.md](SECURITY.md#the-gatekeeper). Done when the ruleset lists the five checks and a
      pull request's deployment shows them under *Deployment Checks*.
- [ ] **The Firewall rule is still there.** Vercel → Firewall: the rate-limit rule on POSTs to
      `/next/` (100 a minute per IP) is listed and enabled.
- [ ] **HSTS preload: decide.** pjk.co.in already sends a preload-ready header and
      hstspreload.org accepts it. Submitting puts pjk.co.in in every browser's built-in list: no
      page on it or any subdomain can ever be served over plain HTTP again, and leaving the list
      takes months. Worth it once every subdomain you will ever use is on HTTPS (they are today).
      To do it: hstspreload.org → enter pjk.co.in → tick both boxes → Submit.

## 3. Keys and accounts

- [ ] **Offline copies of the KYC keys.** `KYC_ENCRYPTION_KEY` and `KYC_BLIND_INDEX_KEY` are written
      down and kept somewhere safe, away from any computer. Without the first, every KYC record is
      lost for good.
- [ ] **Two-factor authentication** on Vercel, Neon, GitHub, Resend, Cloudflare and GoDaddy.
- [ ] **Super admin password rotated**, and never typed into a chat, ticket or email.
- [ ] **Staff accounts.** Everyone who reviews applications has their own account. Only those who
      must see identity and payout details have the **KYC reviewer** role. They have read "Artists
      and partners" in [ADMIN_GUIDE.md](ADMIN_GUIDE.md), the checklist before approving above all.

## 4. Email

- [ ] **Sending.** Resend shows the pjk.co.in domain as verified, and mail from `noreply@pjk.co.in`
      reaches an ordinary Gmail inbox, not its spam folder.
- [ ] **Mailboxes.** Each of these exists and someone reads it: `hello@`, `business@` and `tech@`
      (shown on the site), `yuvraj@` (the grievance officer), and the privacy address the notice
      gives.
- [ ] **Notifications.** **Enquiries → Forms**: Contact and Collaborate each email an inbox. New
      applications, payout details waiting for a check, and works sent for review reach the staff
      inbox.

## 5. The site

- [x] **/collaborate leads to the applications.** "Two ways to begin" and "How it works" were added
      by a migration on 4 October 2026, and the open calls lead to the applications. Read the
      words once in the admin; they are yours to change.
- [ ] **Applications are switched off until 8 November.** Site settings → Applications →
      *Applications are open* is unticked, except during the dress rehearsal.
- [ ] **The closed note.** Site settings → Applications → *Note while applications are closed*
      says what you want visitors to read until 8 November.

- [ ] **Phulhaar's social accounts.** Site settings → Contact & social → *Phulhaar's social
      accounts*: the Instagram, Facebook and Pinterest links. Until they are there, the venture page
      and the decline email leave them out.
- [ ] **Every record the site needs is there.** Signed in to the admin, open
      `https://pjk.co.in/api/health?deep=1`: under `content` it says `"ok":true`, or lists what is
      missing.
      (Or, from a terminal, `DATABASE_URL='<production string>' pnpm check:content`.)
- [ ] **The wait before applying again.** Site settings → Applications → *Days before someone
      declined may apply again* is what you want (90 by default).

## 6. Dress rehearsal (week of 26 October)

- [ ] **Load test on Preview.** Create a Protection Bypass for Automation secret (Vercel →
      Settings → Deployment Protection) and run the three tests in [LOAD_TEST.md](LOAD_TEST.md)
      against a Preview deployment. Never against pjk.co.in. Record the results there.

One full application in production, with your own details, then deleted. It is the only test of
the real email, Blob store, Turnstile keys and KYC encryption together.

- [ ] **Open applications** (Site settings → Applications → *Applications are open*). The public
      can apply while it is on, so do the rehearsal in one sitting and close it straight after.
- [ ] **Apply as an artist** at pjk.co.in/collaborate/artists with your own email, PAN and PAN
      card photo, masked e-Aadhaar and three pictures; it asks for no bank details. Take the
      identity photo with the camera in the page, on an iPad or iPhone in Safari. Stop halfway,
      sign in again from another device, and finish.
- [ ] **Check the emails:** the code, "We have your application", and the staff notification.
- [ ] **Check the admin:** the application is there. The KYC record shows everything masked.
      **Reveal** and **Download** ask for a reason and appear in the security log. The identity
      document box shows the e-Aadhaar check's result.
- [ ] **Ask for changes, do not approve.** Write a short note and press **Ask for changes**, then
      check that email arrives. Approving would issue a real member ID, which is never reused. Approval is
      covered by the end-to-end tests.
- [ ] **Close applications.**
- [ ] **Delete it.** Signed in as the test applicant, **Account → Your data**: withdraw consent and
      ask for deletion. Run the purge (Vercel → Crons → `/next/cron/kyc-purge` → Run), or wait for
      Monday. The security log shows `kyc-purged`. Then, as a super admin, delete any works and
      portfolio pictures, then the application, then the member.

## 7. Launch day, 8 November

- [ ] **The day before: a database snapshot.** Neon → Branches → Create branch from `main`,
      *Current data*, named `snapshot-2026-11-07`. Free while it sits there, and it outlasts the
      restore window ([RUNBOOK.md](RUNBOOK.md#4-restoring-the-database-neon)). Take one the same way
      before any risky migration, at any time.
- [ ] **Read [RUNBOOK.md](RUNBOOK.md) once**, so rolling back is familiar before it is needed.
- [ ] Turn on **Site settings → Applications → Applications are open**.
- [ ] Apply's first step works on a phone: the code arrives.
- [ ] Watch the staff inbox and the security log during the day.

## 8. Before the first payout details are collected

Bank details are asked for only when a sale needs a payout ([KYC.md](KYC.md#payout-details)), so
these can wait until the first work sells.

- [ ] **Neon on the Launch plan**, with the restore window set to 7 days (Neon → Settings →
      Storage / History retention). Done when the plan page says Launch. Still recommended before
      applications open: the applications and identity documents are worth a 7-day restore window
      too.
- [ ] **The first payout, end to end.** On the artist's KYC record, press **Request payout
      details**; the artist adds them in their account; reveal them, send ₹1 and have the artist
      confirm it arrived; press **Approve the details**. Only then pay.
- [ ] **Everyone who pays artists knows the rule:** bank details are never accepted by email,
      WhatsApp or phone, only through the artist's own account ([ADMIN_GUIDE.md](ADMIN_GUIDE.md)).

## 9. The overhaul goes live (December 2026)

The founder's redesign of 25 November 2026 is built on the `overhaul` branch, whose Vercel
preview is the staging link. It goes live as one pull request, `overhaul` → `main`, merged only
once the founder has approved the staging link. Straight after that merge, the test data in
production goes, so that every member ID starts fresh (the brief, section 8).

The wipe comes after the merge, not before: it works on the overhaul's tables, which production
has only once the merge's deploy has migrated it. The report works on either, so the list can be
agreed in advance. Applications stay switched off from the merge until the wipe is done, so
nobody real applies in between and is mistaken for test data.

- [ ] **The list of what goes.** In your own terminal, never pasted anywhere else:
      `read -rs DATABASE_URL && export DATABASE_URL && pnpm test-data:report; unset DATABASE_URL`.
      It only reads. Note every real person in it (anyone who is not a test account).
- [ ] **The keep list.** A file, say `keep.txt`, outside the repository, with each real person's
      email address on its own line. Agree it, and the report, before going on.
- [ ] **The founder has approved the staging link**, in writing.
- [ ] **A database snapshot**, as in section 7 (Neon → Branches → Create branch from `main`,
      *Current data*), named `snapshot-before-overhaul`.
- [ ] **Applications are switched off.** Site settings → Applications → *Applications are open*
      is unticked.
- [ ] **Merge `overhaul` → `main`** by hand, once its checks pass. Production migrates itself on
      deploy (`vercel-build`). `https://pjk.co.in/api/health` shows the merged commit.
- [ ] **The wipe.** Signed in to the admin panel as a super admin, open
      `https://pjk.co.in/admin/wipe-test-data`. It runs on the live server, where the storage keys
      are, so pictures and identity documents go from storage too (Vercel never hands its secret
      settings to a computer, so the terminal script cannot delete those). Type the addresses to
      keep, one per line, and press *Show the list*. Check that everyone under *Kept* is right, and
      that nobody new is under *Deleted*. An address that matches no account stops the wipe. Then
      *Wipe the test data*, and type `WIPE`. What goes and what stays is the founder's list of
      3 December 2026 (Ticket #15, point 6): every member but those kept; every application and
      picture but theirs; every identity check, theirs too; every Help Center ticket. Every contact
      message and form submission stays. The security log records the wipe as `record-deleted`
      (subject *test data*). Run the report again: no test account is left.
- [ ] **Applications are switched back on**, if they were open before.
- [ ] **Live.** Home, Work with us, an application's first step and the Help Center open on a
      phone.

## Not before launch, unless you choose

Each needs an account; ask before adding one.

- Uptime checks against `/api/health` (Better Stack or UptimeRobot).
- Error tracking (Sentry, with `sendDefaultPii: false`).
- Vercel Pro, once artist data is being collected.
- Neon's Scale plan, for an IP allow-list on the database. Vercel's outgoing addresses are not
  fixed on Hobby or Pro, so this only pays off with Vercel's Static IPs; until then the connection
  string is the secret, and RLS and the app role limit what a leaked one can do.
- GitHub Advanced Security, for CodeQL on this private repository. Semgrep covers the same ground
  for free today.
