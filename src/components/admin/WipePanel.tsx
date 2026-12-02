'use client'

import React, { useEffect, useState } from 'react'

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
  enquiries?: number
  helpTickets?: number
  formSubmissions?: number
  failed?: string[]
}

const fetchPlan = async (): Promise<WipeSummary | null> => {
  const response = await fetch(ENDPOINT, { credentials: 'include' }).catch(() => null)
  return response?.ok ? ((await response.json()) as WipeSummary) : null
}

/**
 * Shows everyone and everything the wipe removes, then asks for WIPE typed out. The people
 * shown are sent back with the request, so a person who appears in the meantime is never
 * deleted unseen (src/launch/wipeEndpoints.ts).
 */
export const WipePanel: React.FC = () => {
  const { dialog, ask } = useActionDialog()
  const [plan, setPlan] = useState<WipeSummary | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  const [version, setVersion] = useState(0)

  useEffect(() => {
    let live = true
    fetchPlan().then((next) => {
      if (!live) return
      setPlan(next)
      setError(next ? null : 'The list could not be loaded. Please reload the page.')
    })
    return () => {
      live = false
    }
  }, [version])

  if (error) return <p role="alert">{error}</p>
  if (!plan) return <p>Loading the list…</p>

  const nothing =
    plan.members.length === 0 &&
    plan.curators.length === 0 &&
    plan.enquiries === 0 &&
    plan.helpTickets === 0 &&
    plan.formSubmissions === 0

  const wipe = async () => {
    const answer = await ask({
      title: 'Wipe the test data',
      description:
        'Everyone listed is deleted outright, with their applications, pictures, identity documents, sessions and codes, and every ID they held is freed. Staff accounts, the site’s content and the security log stay. This cannot be undone.',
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
        members: plan.members.map((m) => m.id),
        curators: plan.curators.map((c) => c.id),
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
      <p style={{ opacity: 0.75, margin: '0.5rem 0 2rem' }}>
        Removes every person and message from before launch, so that every member ID starts
        fresh. Staff accounts, pages, posts, ventures, settings and the security log are not
        touched.
      </p>

      <h2 style={{ marginBottom: '0.5rem' }}>People ({plan.members.length})</h2>
      {plan.members.length === 0 ? (
        <p>None.</p>
      ) : (
        <ul style={{ paddingLeft: '1.25rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
          {plan.members.map((m) => (
            <li key={m.id}>
              {m.email ?? '(no email)'} · {m.ids.join(', ') || 'no member ID'}
              {m.applications.length > 0 && ` · ${m.applications.join(', ')}`}
            </li>
          ))}
        </ul>
      )}

      <h2 style={{ marginBottom: '0.5rem' }}>Guest curators ({plan.curators.length})</h2>
      {plan.curators.length === 0 ? (
        <p>None.</p>
      ) : (
        <ul style={{ paddingLeft: '1.25rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
          {plan.curators.map((c) => (
            <li key={c.id}>
              {c.email ?? '(no email)'} · {c.reference}
            </li>
          ))}
        </ul>
      )}

      <h2 style={{ marginBottom: '0.5rem' }}>Also removed</h2>
      <ul style={{ paddingLeft: '1.25rem', lineHeight: 1.7, marginBottom: '2rem' }}>
        <li>Contact and enquiry messages: {plan.enquiries}</li>
        <li>Help Center tickets: {plan.helpTickets}</li>
        <li>Older form submissions: {plan.formSubmissions}</li>
        <li>Rate-limit counters and unused sign-in codes</li>
      </ul>

      {result && (
        <div role="status" style={{ marginBottom: '1.5rem' }}>
          {result.message ? (
            <p>{result.message}</p>
          ) : (
            <p>
              Done. Deleted {result.members} member(s), {result.applications} application(s),{' '}
              {result.pictures} picture(s), {result.enquiries} message(s), {result.helpTickets}{' '}
              ticket(s) and {result.formSubmissions} older form submission(s).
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
          disabled={busy}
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
