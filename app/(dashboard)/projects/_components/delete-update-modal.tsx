"use client"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Trash } from "lucide-react"
import { useParams } from "next/navigation"
import { useActionState, useEffect, useState } from "react"
import deleteUpdate from "../actions/delete-update"
import { toast } from "sonner"

export function DeleteUpdateModal({ updateId }: { updateId: string }) {
  const { id } = useParams()
  const [open, setOpen] = useState(false)
  const [state, formAction, isPending] = useActionState(deleteUpdate, null)

  const values = state?.success === "false" ? state : undefined

  useEffect(() => {
    if (state?.success === "true") {
      setOpen(false)
      toast.success(state?.message)
    } else if (state?.success === "false") {
      toast.error(
        state.message?.error ?? "Failed to delete update. Please try again."
      )
    }
  }, [state])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            type="button"
            className="flex cursor-pointer flex-col items-center"
          >
            <Trash className="size-6 stroke-rose-600 stroke-1" />
            <span className="text-lo-xs text-rose-600">Delete</span>
          </button>
        }
      />
      <DialogContent className="rounded-sm sm:max-w-sm">
        <form action={formAction}>
          <DialogHeader>
            <DialogTitle>Delete Update</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this update? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>

          {/* Update ID */}
          <input type="hidden" name="updateId" value={updateId} />
          {/* Project ID */}
          <input type="hidden" name="projectId" value={id} />

          {/* General error */}
          {values?.message?.error?.length ? (
            <p className="mt-4 text-red-600" role="alert">
              {values.message.error}
            </p>
          ) : null}

          {/* footer */}
          <DialogFooter className="mt-4">
            <DialogClose
              render={
                <Button
                  type="button"
                  className={"rounded-full"}
                  variant="outline"
                  disabled={isPending}
                >
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
              className={"rounded-full"}
              variant="destructive"
              disabled={isPending}
            >
              {isPending ? "Deleting.." : "Delete"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
