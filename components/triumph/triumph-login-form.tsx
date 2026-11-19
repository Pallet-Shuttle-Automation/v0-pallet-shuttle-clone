"use client"

import { useActionState } from "react"
import { Loader2, LogIn } from "lucide-react"
import { triumphLogin, type TriumphLoginState } from "@/app/triumph/login/actions"

const fieldClass =
  "h-11 rounded-md border border-hmi-line bg-hmi px-3 text-base text-hmi-ink outline-none focus-visible:border-hmi-ink focus-visible:ring-2 focus-visible:ring-hmi-active"
const labelClass = "text-xs font-semibold uppercase tracking-widest text-hmi-ink/70"

export function TriumphLoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState<TriumphLoginState, FormData>(triumphLogin, {})
  const errorProps = state.error
    ? { "aria-invalid": true, "aria-describedby": "triumph-login-error" }
    : {}

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="next" value={next} />

      <div className="flex flex-col gap-2">
        <label htmlFor="triumph-username" className={labelClass}>
          Username
        </label>
        <input
          id="triumph-username"
          name="username"
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          defaultValue={state.username}
          className={fieldClass}
          {...errorProps}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="triumph-password" className={labelClass}>
          Password
        </label>
        <input
          id="triumph-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={`${fieldClass} font-mono tracking-widest`}
          {...errorProps}
        />
        {state.error ? (
          <p id="triumph-login-error" role="alert" className="text-sm font-medium text-hmi-alarm">
            {state.error}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-1 flex h-11 items-center justify-center gap-2 rounded-md bg-hmi-ink text-sm font-semibold text-hmi-panel transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <LogIn className="size-4" aria-hidden="true" />
        )}
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  )
}
