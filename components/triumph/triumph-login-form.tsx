"use client"

import { useActionState, useState } from "react"
import { Loader2, LogIn, UserRound } from "lucide-react"
import { triumphLogin, type TriumphLoginState } from "@/app/triumph/login/actions"
import { cn } from "@/lib/utils"

type Props = {
  next: string
  users: ReadonlyArray<{ id: string; name: string }>
}

export function TriumphLoginForm({ next, users }: Props) {
  const [state, formAction, pending] = useActionState<TriumphLoginState, FormData>(triumphLogin, {})
  const [selected, setSelected] = useState<string>(state.userId ?? "")

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <input type="hidden" name="next" value={next} />

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-xs font-semibold uppercase tracking-widest text-hmi-ink/70">Who&apos;s signing in?</legend>
        <div className="grid grid-cols-3 gap-2">
          {users.map((user) => {
            const active = selected === user.id
            return (
              <label
                key={user.id}
                className={cn(
                  "flex cursor-pointer flex-col items-center gap-2 rounded-md border px-2 py-4 text-sm font-semibold transition-colors",
                  "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-hmi-active has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-hmi-panel",
                  active
                    ? "border-hmi-ink bg-hmi-ink text-hmi-panel"
                    : "border-hmi-line bg-hmi text-hmi-ink hover:border-hmi-ink",
                )}
              >
                <input
                  type="radio"
                  name="user"
                  value={user.id}
                  checked={active}
                  onChange={() => setSelected(user.id)}
                  required
                  className="sr-only"
                />
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full border",
                    active ? "border-hmi-panel/40" : "border-hmi-line bg-hmi-panel",
                  )}
                  aria-hidden="true"
                >
                  <UserRound className="size-5" />
                </span>
                {user.name}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="triumph-password" className="text-xs font-semibold uppercase tracking-widest text-hmi-ink/70">
          Password
        </label>
        <input
          id="triumph-password"
          name="password"
          type="password"
          inputMode="numeric"
          autoComplete="current-password"
          required
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "triumph-login-error" : undefined}
          className="h-11 rounded-md border border-hmi-line bg-hmi px-3 font-mono text-base tracking-widest text-hmi-ink outline-none focus-visible:border-hmi-ink focus-visible:ring-2 focus-visible:ring-hmi-active"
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
        className="flex h-11 items-center justify-center gap-2 rounded-md bg-hmi-ink text-sm font-semibold text-hmi-panel transition-opacity hover:opacity-90 disabled:opacity-60"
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
