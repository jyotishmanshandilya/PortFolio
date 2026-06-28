'use client'

import { useActionState } from 'react'
import { login } from '@/app/actions/auth'

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined)

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <p className="font-mono text-xs text-[#71717a] mb-1">~/admin</p>
          <h1 className="text-2xl font-bold text-white">Sign in</h1>
        </div>

        <form action={action} className="space-y-4">
          {state?.error && (
            <p className="text-sm text-[#ef4444] bg-[#ef444420] border border-[#ef444440] rounded-lg px-4 py-3">
              {state.error}
            </p>
          )}

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm text-[#a1a1aa]">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              defaultValue="admin@admin.com"
              className="w-full bg-[#0f0f12] border border-[#27272a] rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-[#52525b] focus:outline-none focus:border-[#f08c00] transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm text-[#a1a1aa]">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full bg-[#0f0f12] border border-[#27272a] rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-[#52525b] focus:outline-none focus:border-[#f08c00] transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-[#f08c00] hover:bg-[#d47a00] disabled:opacity-50 text-black font-semibold rounded-lg px-4 py-2.5 text-sm transition-colors mt-2"
          >
            {pending ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}
