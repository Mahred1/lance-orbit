"use client"
import { ROUTES } from "@/app/constants/routes"
import { ClientPortalItem } from "@/app/types/project.types"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import TitleButton from "@/components/ui/title-button"
import { cn } from "cn"
import Link from "next/link"
import { env } from "process"

type clientPortalConfigProps = {
  clientPortal: ClientPortalItem
  projectName: string
}
const ClietnPortalConfig = ({
  clientPortal,
  projectName,
}: clientPortalConfigProps) => {
  const BASE_URL = process.env.NEXT_PUBLIC_APP_URL
  const {  isActive, token } = clientPortal
  return (
    <div className="w-full border border-gray-300 bg-gray-100 px-5 pt-10 pb-5">
      <TitleButton title={projectName}></TitleButton>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Link
            className="underline underline-offset-3 hover:text-blue-600"
            target="_blank"
            href={ROUTES.PORTAL(token)}
          >{`${BASE_URL}/${ROUTES.PORTAL(token).slice(0, 20)}`}</Link>
          <span
            className={cn(
              isActive ? "text-green-500" : "text-red-500",
              "text-sm font-medium"
            )}
          >
            {isActive ? "online" : "offline"}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span>Portal Access</span>
          <Switch checked={isActive} />
        </div>
        <div className="flex justify-end w-full mt-8 ">
          <Button  className={'rounded-full cursor-pointer'}  variant={'destructive'}>Delete</Button>
        </div>
      </div>
    </div>
  )
}

export default ClietnPortalConfig
