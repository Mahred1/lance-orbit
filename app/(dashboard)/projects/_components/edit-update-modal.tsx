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
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "cn"
import { SquarePen } from "lucide-react"
import { useParams } from "next/navigation"
import { useActionState, useEffect, useState } from "react"
import editUpdate from "../actions/edit-update"
import { toast } from "sonner"

type EditUpdateModalProps = {
  updateId: string
  title: string
  description: string | null
}

export function EditUpdateModal({
  updateId,
  title,
  description,
}: EditUpdateModalProps) {
  const { id } = useParams()
  const [open, setOpen] = useState(false)
  const [state, formAction, isPending] = useActionState(editUpdate, null)

  const values = state?.success === "false" ? state : undefined

  useEffect(() => {
    if (state?.success === "true") {
      setOpen(false)
      toast.success(state?.message)
    } else if (state?.success === "false") {
      toast.error(
        state.message?.error ?? "Failed to edit update. Please check the form."
      )
    }
  }, [state])
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button
            type="button"
            className="flex cursor-pointer flex-col items-start"
          >
            <SquarePen className="size-6 stroke-1" />
            <span className="text-lo-xs">Edit</span>
          </button>
        }
      />
      <DialogContent className="rounded-sm sm:max-w-sm">
        <form action={formAction}>
          <DialogHeader>
            <DialogTitle>Edit Update</DialogTitle>
            <DialogDescription>
              Update this project update&apos;s details. Be sure to click Edit
              after completing the form.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            {/* Update ID */}
            <input type="hidden" name="updateId" value={updateId} />
            {/* Project ID */}
            <input type="hidden" name="projectId" value={id} />

            {/* General error */}
            {values?.message?.error?.length ? (
              <p className="text-red-600" role="alert">
                {values.message.error}
              </p>
            ) : null}

            {/* Title field */}
            <Field
              data-invalid={values?.message?.title?.length ? "true" : "false"}
            >
              <Label htmlFor="title">Title</Label>
              <Input
                aria-invalid={values?.message.title ? "true" : "false"}
                required
                type="text"
                minLength={3}
                maxLength={100}
                defaultValue={values?.data?.title ?? title}
                className={cn(
                  values?.message?.title && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="title"
                name="title"
                placeholder="Milestone one completed"
              />
              {(values?.message?.title?.length ?? 0) > 0 && (
                <p className="text-red-600" role="alert">
                  {values?.message?.title}
                </p>
              )}
            </Field>

            {/* Description field */}
            <Field
              data-invalid={
                values?.message?.description?.length ? "true" : "false"
              }
            >
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                aria-invalid={values?.message.description ? "true" : "false"}
                maxLength={1000}
                defaultValue={values?.data?.description ?? description ?? ""}
                className={cn(
                  values?.message?.description && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="description"
                name="description"
                placeholder="Describe what changed in this update..."
              />
              {(values?.message?.description?.length ?? 0) > 0 && (
                <p className="text-red-600" role="alert">
                  {values?.message?.description}
                </p>
              )}
            </Field>
          </FieldGroup>

          {/* footer */}
          <DialogFooter className="mt-4">
            <DialogClose
              render={
                <Button className={"rounded-full"} variant="outline">
                  Cancel
                </Button>
              }
            />
            <Button type="submit" className={"rounded-full"}>
              {isPending ? "Saving.." : "Edit"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
