'use client'

import React, { useEffect, useId, useState } from 'react'

import type { WipeSummary } from '@/launch/wipeEndpoints'

import { useActionDialog } from './ActionDialog'

const ENDPOINT = '/api/test-data-wipe'
const CONFIRM = 'WIPE'

type Result = {
  ok?: boolean
  message?: string
  members?: number
  applications?: number
  pictures?: number
  identity?: number
  helpTickets?: number
  failed?: string[]
}

const fetchPlan = async (keep: string): Promise<WipeSummary | null> => {
  const response = await fetch(`${ENDPOINT}?keep=${encodeURIComponent(keep)}`, {
    credentials: 'include',
  }).catch(() => null)
  return response?.ok ? ((await response.json()) as WipeSummary) : null
}

const list = { paddingLeft: '1.25rem', lineHeight: 1.7, marginBottom: '1.5rem' } as const

/**
 * Asks whom to keep, shows everyone and everything the wipe removes and keeps, then asks for WIPE
 * typed out. The people shown are sent back with the request, so a person who appears in the
 * meantime is never deleted unseen (src/launch/wipeEndpoints.ts).
 */
export const WipePanel: React.FC = () => {
  const { dialog, ask } = useActionDialog()
  const keepId = useId()
  const [keepText, setKeepText] = useState('')
  // The keep list the shown plan was made with; the wipe uses exactly this
  const [keep, setKeep] = useState('')
  const [plan, setPlan] = useState<WipeSummary | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let live = true
    fetchPlan(keep).then((next) => {
      if (!live) return
      setPlan(next)
      setError(next ? null : 'The list could not be loaded. Please reload the page.')
    })
    return () => {
      live = false
    }
  }, [keep, version])

  const intro = (
    <p style={{ opacity: 0.75, margin: '0.5rem 0 1.5rem' }}>
      Removes the test accounts from before launch, so that every member ID starts fresh. Contact
      messages, form submissions, staff accounts, pages, posts, ventures, settings and the security
      log are not touched.
    </p>
  )

  const keepForm = (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setResult(null)
        setPlan(null)
        setKeep(keepText.trim())
        setVersion((v) => v + 1)
      }}
      style={{ margin: '0 0 2rem' }}
    >
      <div className="field-type textarea" style={{ marginBottom: '0.75rem' }}>
        <label className="field-label" htmlFor={keepId}>
          Accounts to keep
        </label>
        <textarea
          aria-describedby={`${keepId}-hint`}
          id={keepId}
          onChange={(e) => setKeepText(e.target.value)}
          rows={3}
          style={{ width: '100%', maxWidth: 520 }}
          value={keepText}
        />
        <p id={`${keepId}-hint`} style={{ opacity: 0.75, marginTop: '0.25rem' }}>
          Their email addresses, one per line. Each must belong to an account.
        </p>
      </div>
      <button className="btn btn--size-small btn--style-secondary" type="submit">
        Show the list
      </button>
    </form>
  )

  if (error)
    return (
      <>
        {intro}
        {keepForm}
        <p role="alert">{error}</p>
      </>
    )
  if (!plan)
    return (
      <>
        {intro}
        {keepForm}
        <p>Loading the list…</p>
      </>
    )

  const nothing =
    plan.members.length === 0 &&
    plan.unlinked.length === 0 &&
    plan.strayPictures === 0 &&
    plan.strayIdentity === 0 &&
    plan.helpTickets === 0 &&
    plan.keptMembers.every((m) => !m.identity && !m.agreements)

  const wipe = async () => {
    const answer = await ask({
      title: 'Wipe the test data',
      description:
        'Everyone listed under Deleted goes outright, with their applications, pictures, identity documents, sessions and codes, and every ID they held is freed. Every identity check goes, a kept person’s too, and every Help Center ticket. Kept people, contact messages, form submissions, staff accounts, the site’s content and the security log stay. This cannot be undone.',
      typed: { label: `To confirm, type ${CONFIRM}`, expect: CONFIRM },
      confirmLabel: 'Wipe',
      danger: true,
    })
    if (!answer) return
    setBusy(true)
    setResult(null)
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        confirm: answer.typed,
        keep: plan.keep,
        members: plan.members.map((m) => m.id),
        unlinked: plan.unlinked.map((a) => a.id),
      }),
    }).catch(() => null)
    const body = ((await response?.json().catch(() => ({}))) ?? {}) as Result
    setBusy(false)
    setResult(
      response?.ok ? body : { message: body.message ?? 'The wipe did not run. Please try again.' },
    )
    setVersion((v) => v + 1)
  }

  return (
    <>
      {intro}
      {keepForm}

      {plan.keepUnmatched.length > 0 && (
        <p role="alert" style={{ marginBottom: '1.5rem', color: 'var(--theme-error-500)' }}>
          No account has {plan.keepUnmatched.join(', ')}. The wipe cannot run until every address to
          keep belongs to an account.
        </p>
      )}

      <h2 style={{ marginBottom: '0.5rem' }}>Kept ({plan.keptMembers.length})</h2>
      {plan.keptMembers.length === 0 ? (
        <p style={{ marginBottom: '1.5rem' }}>Nobody. Type an address above to keep someone.</p>
      ) : (
        <ul style={list}>
          {plan.keptMembers.map((m) => (
            <li key={m.id}>
              {m.email ?? '(no email)'} · {m.ids.join(', ') || 'no member ID'}
              {m.applications.length > 0 && ` · ${m.applications.join(', ')}`} · {m.pictures}{' '}
              picture(s) kept
              {m.identity && ' · identity check removed'}
              {m.agreements > 0 && ` · ${m.agreements} signed agreement(s) removed with it`}
            </li>
          ))}
        </ul>
      )}

      <h2 style={{ marginBottom: '0.5rem' }}>Deleted ({plan.members.length})</h2>
      {plan.members.length === 0 ? (
        <p style={{ marginBottom: '1.5rem' }}>None.</p>
      ) : (
        <ul style={list}>
          {plan.members.map((m) => (
            <li key={m.id}>
              {m.email ?? '(deleted applicant)'} · {m.ids.join(', ') || 'no member ID'}
              {m.applications.length > 0 && ` · ${m.applications.join(', ')}`}
            </li>
          ))}
        </ul>
      )}

      <h2 style={{ marginBottom: '0.5rem' }}>
        Applications without an account ({plan.unlinked.length})
      </h2>
      {plan.unlinked.length === 0 ? (
        <p style={{ marginBottom: '1.5rem' }}>None.</p>
      ) : (
        <ul style={list}>
          {plan.unlinked.map((a) => (
            <li key={a.id}>
              {a.email ?? '(no email)'} · {a.reference}
            </li>
          ))}
        </ul>
      )}

      <h2 style={{ marginBottom: '0.5rem' }}>Also removed</h2>
      <ul style={list}>
        <li>Help Center tickets: {plan.helpTickets}</li>
        <li>Pictures that belong to no one: {plan.strayPictures}</li>
        <li>Identity checks and documents that belong to no one: {plan.strayIdentity}</li>
        <li>Rate-limit counters and unused sign-in codes</li>
      </ul>

      <h2 style={{ marginBottom: '0.5rem' }}>Not touched</h2>
      <ul style={{ ...list, marginBottom: '2rem' }}>
        <li>Contact and enquiry messages: {plan.messagesKept.enquiries}</li>
        <li>Older form submissions: {plan.messagesKept.formSubmissions}</li>
      </ul>

      {result && (
        <div role="status" style={{ marginBottom: '1.5rem' }}>
          {result.message ? (
            <p>{result.message}</p>
          ) : (
            <p>
              Done. Deleted {result.members} member(s), {result.applications} application(s),{' '}
              {result.pictures} picture(s), {result.identity} identity check(s) and{' '}
              {result.helpTickets} ticket(s).
            </p>
          )}
          {result.failed && result.failed.length > 0 && (
            <>
              <p>These could not be deleted:</p>
              <ul style={{ paddingLeft: '1.25rem' }}>
                {result.failed.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {nothing ? (
        <p>There is no test data left.</p>
      ) : (
        <button
          className="btn btn--size-medium pjk-btn-danger"
          disabled={busy || plan.keepUnmatched.length > 0}
          onClick={() => void wipe()}
          type="button"
        >
          {busy ? 'Wiping…' : 'Wipe the test data'}
        </button>
      )}
      {dialog}
    </>
  )
}
