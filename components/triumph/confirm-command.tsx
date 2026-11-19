"use client"

import type { ReactNode } from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function ConfirmCommand({
  title,
  description,
  confirmLabel,
  disabled,
  onConfirm,
  children,
}: {
  title: string
  description: string
  confirmLabel: string
  disabled?: boolean
  onConfirm: () => void
  children: ReactNode
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          className="flex items-center gap-3 rounded-md border-2 border-hmi-ink bg-hmi px-4 py-3 text-left text-sm font-bold text-hmi-ink transition-colors hover:bg-hmi-ink hover:text-hmi-panel disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-hmi disabled:hover:text-hmi-ink"
        >
          {children}
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>{confirmLabel}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
