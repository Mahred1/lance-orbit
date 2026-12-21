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
import { useParams } from "next/navigation"
import { useActionState, useEffect, useState } from "react"
import { toast } from "sonner"
import deleteClientPortal from "../actions/delete-client-portal"

export function DeleteClientPortalModal({ portalId }: { portalId: string }) {
  const { id } = useParams()
  const [open, setOpen] = useState(false)
  const [state, formAction, isPending] = useActionState(
    deleteClientPortal,
    null
  )

  const values = state?.success === "false" ? state : undefined

  useEffect(() => {
    if (state?.success === "true") {
      setOpen(false)
      toast.success(state?.message)
    } else if (state?.success === "false") {
      toast.error(
        state.message?.error ??
          "Failed to delete client portal. Please try again."
      )
    }
  }, [state])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            className="cursor-pointer rounded-full"
            variant="destructive"
          >
            Delete
          </Button>
        }
      />
      <DialogContent className="rounded-sm sm:max-w-sm">
        <form action={formAction}>
          <DialogHeader>
            <DialogTitle>Delete Client Portal</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this client portal? This action
              cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {/* Portal ID */}
          <input type="hidden" name="portalId" value={portalId} />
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
              {isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
