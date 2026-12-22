"use client"

import { ROUTES } from "@/app/constants/routes"
import { ClientPortalItem } from "@/app/types/project.types"
import { Switch } from "@/components/ui/switch"
import TitleButton from "@/components/ui/title-button"
import { cn } from "cn"
import { Copy } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { useActionState, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { DeleteClientPortalModal } from "./delete-client-portal-modal"
import updateClientPortal from "../actions/update-portal-access"

type ClientPortalConfigProps = {
  clientPortal: ClientPortalItem
  projectName: string
}

const ClientPortalConfig = ({
  clientPortal,
  projectName,
}: ClientPortalConfigProps) => {
  // Strip trailing slash so joining with the route never produces "//".
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? ""
  const { id, projectId, isActive, token } = clientPortal

  // Internal route for navigation, full URL for display/copying.
  const portalPath = ROUTES.PORTAL(token)
  const portalUrl = `${baseUrl.replace(/\/$/, "")}${portalPath}`

  // Editable local value; `isActive` is the persisted DB value.
  const [toggleAccess, setToggleAccess] = useState(isActive)
  const [state, formAction, isPending] = useActionState(
    updateClientPortal,
    null
  )

  // Only show Save when the switch differs from what's stored.
  const hasChange = toggleAccess !== isActive

  useEffect(() => {
    if (state?.success === "true") {
      toast.success(state.message)
    } else if (state?.success === "false") {
      toast.error(state.message.error ?? "Failed to update portal access.")
    }
  }, [state])

  const copyText = async (text: string) => {
    await navigator.clipboard.writeText(text)
    toast.success("Url copied to clipboard.")
  }

  return (
    <div className="w-full border border-gray-300 bg-gray-100 px-5 pt-10 pb-5">
      <TitleButton title={projectName} />

      <div className="mt-6 flex flex-col">
        {/* Portal link and status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link
              className="inline-flex min-w-0 items-center gap-1.5 text-lo-sm text-gray-600 underline underline-offset-4 transition-colors hover:text-blue-600 focus-visible:rounded-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
              target="_blank"
              rel="noopener noreferrer"
              href={portalPath}
            >
              <span className="truncate">{portalUrl}</span>
            </Link>
            <Copy
              onClick={() => copyText(portalUrl)}
              className="size-4 shrink-0 cursor-pointer stroke-gray-400"
              aria-hidden="true"
            />
          </div>

          {/* Reflects persisted `isActive`, not the unsaved toggle */}
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-lo-xs font-medium",
              isActive
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            )}
          >
            {isActive ? "Online" : "Offline"}
          </span>
        </div>

        {/* Access toggle */}
        <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
          <label
            htmlFor="portal-access"
            className="text-lo-sm font-medium text-gray-700"
          >
            Portal Access
          </label>
          <Switch
            id="portal-access"
            onCheckedChange={(checked) => setToggleAccess(checked)}
            checked={toggleAccess}
          />
        </div>

        {/* Save and Delete actions */}
        <div className="mt-4 flex justify-end gap-2 border-t border-gray-200 pt-4">
          <form action={formAction}>
            <input type="hidden" name="portalId" value={id} />
            <input type="hidden" name="projectId" value={projectId} />
            {/* Schema expects "true"/"false" strings */}
            <input type="hidden" name="isActive" value={String(toggleAccess)} />
            <Button
              type="submit"
              hidden={!hasChange}
              className={"cursor-pointer rounded-full border border-gray-200"}
              variant={"secondary"}
            >
              {isPending ? "Saving..." : "Save"}
            </Button>
          </form>

          <DeleteClientPortalModal portalId={clientPortal.id} />
        </div>
      </div>
    </div>
  )
}

export default ClientPortalConfig
