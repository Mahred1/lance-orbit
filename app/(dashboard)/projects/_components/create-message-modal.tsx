"use client"
import AddButton from "@/components/ui/add-button"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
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
import { Plus } from "lucide-react"
import { useParams } from "next/navigation"
import { useActionState, useEffect, useState } from "react"
import createMessage from "../actions/create-message"
import { toast } from "sonner"

export function CreateMessageModal() {
  const [open, setOpen] = useState(false)
  const [state, formAction, isPending] = useActionState(createMessage, null)
  const { id } = useParams()

  const values = state?.success === "false" ? state : undefined

  useEffect(() => {
    if (state?.success === "true") {
      setOpen(false)
      toast.success(state?.message)
    }
  }, [state])
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <AddButton text="Message">
            <Plus className="stroke-1" />
          </AddButton>
        }
      />
      <DialogContent className="rounded-sm sm:max-w-sm">
        <form action={formAction}>
          <DialogHeader>
            <DialogTitle>Create Message</DialogTitle>
            <DialogDescription>
              Add a new message to this project. Be sure to click Save after
              completing the form.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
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
                minLength={1}
                maxLength={100}
                defaultValue={values?.data?.title ?? ""}
                className={cn(
                  values?.message?.title && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="title"
                name="title"
                placeholder="Project kickoff"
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
              <Label htmlFor="description">Description</Label>
              <Textarea
                aria-invalid={values?.message.description ? "true" : "false"}
                required
                minLength={3}
                maxLength={1000}
                defaultValue={values?.data?.description ?? ""}
                className={cn(
                  values?.message?.description && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="description"
                name="description"
                placeholder="Write the message for this project..."
              />
              {(values?.message?.description?.length ?? 0) > 0 && (
                <p className="text-red-600" role="alert">
                  {values?.message?.description}
                </p>
              )}
            </Field>

            {/* Pinned field */}
            <Field orientation="horizontal">
              <Checkbox
                id="pinned"
                name="pinned"
                defaultChecked={values?.data?.pinned === "on"}
              />
              <Label htmlFor="pinned">Pin this message</Label>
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
              {isPending ? "Saving.." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
