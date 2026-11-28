import { FreemanHeader } from "@/components/freeman/freeman-header"
import { FreemanConsole } from "@/components/freeman/freeman-console"

export default function FreemanPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <FreemanHeader />
      <FreemanConsole />
    </div>
  )
}
