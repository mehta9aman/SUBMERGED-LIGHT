'use client'

import { useActionState } from 'react'
import { login } from '@/app/admin/actions'

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(login, null)

  return (
    <div className="flex w-full max-w-sm flex-col gap-8 border border-pearl/15 p-8">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.28em] text-sunlit">Submerged Light</p>
        <h1 className="font-serif text-4xl font-light text-pearl">Admin</h1>
      </div>

      {configured ? (
        <form action={action} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-xs uppercase tracking-[0.18em] text-seafoam">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="border border-input bg-midnight px-4 py-3 text-sm text-pearl focus-visible:border-sunlit focus-visible:outline-none"
            />
          </div>
          {state?.error && (
            <p role="alert" className="text-sm text-destructive">
              {state.error}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="bg-sunlit px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-navy transition-opacity disabled:opacity-60"
          >
            {pending ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      ) : (
        <p className="text-sm leading-relaxed text-seafoam">
          Admin access is disabled until an <code className="text-pearl">ADMIN_PASSWORD</code> environment variable is
          set for this project.
        </p>
      )}

      <a href="/" className="text-xs uppercase tracking-[0.18em] text-seafoam hover:text-pearl">
        ← Back to site
      </a>
    </div>
  )
}
