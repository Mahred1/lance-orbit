"use client"
import { ROUTES } from "@/app/constants/routes"
import { ClientPortalItem } from "@/app/types/project.types"
import { Switch } from "@/components/ui/switch"
import TitleButton from "@/components/ui/title-button"
import { cn } from "cn"
import { Copy } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { DeleteClientPortalModal } from "./delete-client-portal-modal"
import { useState } from "react"
import { Button } from "@/components/ui/button"

type ClientPortalConfigProps = {
  clientPortal: ClientPortalItem
  projectName: string
}

const ClientPortalConfig = ({
  clientPortal,
  projectName,
}: ClientPortalConfigProps) => {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? ""
  const { isActive, token } = clientPortal
  const portalPath = ROUTES.PORTAL(token)
  const portalUrl = `${baseUrl.replace(/\/$/, "")}${portalPath}`

  const [toggleAccess, setToggleAccess] = useState(isActive)

  const hasChange = toggleAccess !== isActive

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

        {/* delete and save zone */}
        <div className="mt-4 flex justify-end gap-2 border-t border-gray-200 pt-4">
        <form action="">
            <Button type="submit"
            hidden={!hasChange}
            className={"cursor-pointer rounded-full border border-gray-200"}
            variant={"secondary"}
          >
            Save
          </Button>

        </form>
        
          <DeleteClientPortalModal portalId={clientPortal.id} />
        </div>
      </div>
    </div>
  )
}

export default ClientPortalConfig
