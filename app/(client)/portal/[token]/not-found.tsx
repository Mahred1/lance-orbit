import { buttonVariants } from "@/components/ui/button"
import { cn } from "cn"
import Link from "next/link"

export default function PortalNotFound() {
  return (
    <div className="mt-40 flex min-h-dvh min-w-fit flex-col items-center justify-start gap-3">
      <h1 className="w-fit text-xl font-medium">{"Portal not found."}</h1>
      <p className="text-sm text-gray-500">
        This portal link is invalid or no longer active.
      </p>
      <Link href="/" className={cn(buttonVariants({ variant: "default" }))}>
        Back to home
      </Link>
    </div>
  )
}
