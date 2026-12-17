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
import { Plus } from "lucide-react"
import { useParams } from "next/navigation"
import { useActionState, useEffect, useState } from "react"
import createMessage from "../actions/create-message"
import { toast } from "sonner"

export function CreateMessageModal() {
  const [open, setOpen] = useState(false)
  const [state, formAction, isPending] = useActionState(createMessage, null)

  useEffect(() => {
    if (state?.success === "true") {
      setOpen(false)
      toast.success(state?.message)
    }
  }, [state])
  const { id } = useParams()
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
            {/* Title field */}
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input
                required
                type="text"
                minLength={1}
                maxLength={100}
                className="rounded-[3px]"
                id="title"
                name="title"
                placeholder="Project kickoff"
              />
            </Field>

            {/* Description field */}
            <Field>
              <Label htmlFor="description">Description</Label>
              <Textarea
                required
                minLength={3}
                maxLength={1000}
                className="rounded-[3px]"
                id="description"
                name="description"
                placeholder="Write the message for this project..."
              />
            </Field>

            {/* Pinned field */}
            <Field orientation="horizontal">
              <Checkbox id="pinned" name="pinned" />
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
