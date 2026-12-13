"use client"

import { Button } from "@/components/ui/button"

export default function ProjectError({ reset }: { reset: () => void }) {
  return (
    <div className="mt-40 flex min-h-dvh min-w-fit flex-col items-center justify-start gap-3">
      <h1 className="w-fit text-xl font-medium">
        {"Failed to fetch projects, Please try again."}
      </h1>
      <Button variant={"default"} className={""} onClick={() => reset()}>
        Try again
      </Button>
    </div>
  )
}
