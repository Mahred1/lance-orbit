import { ROUTES } from "@/app/constants/routes"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "cn"
import Link from "next/link"

export default function ProjectNotFound() {
  return (
    <div className="mt-40 flex min-h-dvh min-w-fit flex-col items-center justify-start gap-3">
      <h1 className="w-fit text-xl font-medium">
        {"Project not found."}
      </h1>
      <Link
        href={ROUTES.PROJECTS}
        className={cn(buttonVariants({ variant: "default" }))}
      >
        Back to projects
      </Link>
    </div>
  )
}
