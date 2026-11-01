"use client"

import { useActionState } from "react"
import { Lock } from "lucide-react"
import { login, type LoginState } from "@/app/palletshuttle/simulation/login/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"

export function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, {})

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="next" value={next} />
      <div className="flex flex-col gap-2">
        <Label htmlFor="sim-password">Password</Label>
        <Input
          id="sim-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "sim-password-error" : undefined}
        />
        {state.error ? (
          <p id="sim-password-error" role="alert" className="text-sm text-destructive">
            {state.error}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? <Spinner /> : <Lock className="size-4" aria-hidden="true" />}
        {pending ? "Checking..." : "Unlock Command Center"}
      </Button>
    </form>
  )
}
