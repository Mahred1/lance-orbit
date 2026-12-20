"use client"
import AddButton from "@/components/ui/add-button"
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import type { Client } from "@/src/generated/prisma/client"
import { Plus } from "lucide-react"
import { ClientSelect } from "./client-select"
import { useActionState, useEffect, useState } from "react"
import createProject from "../actions/create-project"
import { cn } from "cn"
import { toast } from "sonner"

type ProjectCreateModalProps = Pick<Client, "id" | "name">

export function ProjectCreateModal({
  clientOptions,
}: {
  clientOptions: ProjectCreateModalProps[]
}) {
  const [state, formAction, isPending] = useActionState(createProject, null)
  const [open, setOpen] = useState(false)

  const values = state?.success === "false" ? state : undefined

  useEffect(() => {
    if (state?.success === "true") {
      setOpen(false)
      toast.success(state.message)
    }
  }, [state])
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <AddButton text="Project">
            <Plus className="stroke-1" />
          </AddButton>
        }
      />
      <DialogContent className="rounded-sm sm:max-w-sm">
        <form action={formAction}>
          <DialogHeader>
            <DialogTitle>Create Project</DialogTitle>
            <DialogDescription>
              Create a new project to begin managing. Be sure to click Save
              after completing the forms.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            {/* General error */}
            {values?.message?.error?.length ? (
              <p className="text-red-600" role="alert">
                {values.message.error}
              </p>
            ) : null}

            {/* Name field */}
            <Field
              data-invalid={values?.message?.name?.length ? "true" : "false"}
            >
              <Label htmlFor="name">Name</Label>
              <Input
                aria-invalid={values?.message.name ? "true" : "false"}
                required
                type="text"
                defaultValue={values?.data?.name ?? ""}

                minLength={3}
                className={cn(
                  values?.message.name && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="name"
                name="name"
                placeholder="Landing page"
              />
              {(values?.message?.name?.length ?? 0) > 0 && (
                <p className="text-red-600" role="alert">
                  {values?.message?.name}
                </p>
              )}
            </Field>

            {/* description field */}
            <Field
              data-invalid={
                values?.message?.description?.length ? "true" : "false"
              }
            >
              <Label htmlFor="description">Description</Label>
              <Input
                aria-invalid={values?.message.description ? "true" : "false"}
                className={cn(
                  values?.message.description && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="description"
                name="description"
                type="text"
                defaultValue={values?.data?.description ?? ""}
                placeholder="Build a landing page for...."
              />
              {(values?.message?.description?.length ?? 0) > 0 && (
                <p className="text-red-600" role="alert">
                  {values?.message?.description}
                </p>
              )}
            </Field>

            {/* budget field */}
            <Field
              data-invalid={values?.message?.budget?.length ? "true" : "false"}
            >
              <Label htmlFor="budget">Budget</Label>
              <InputGroup className={"rounded-[3px]"}>
                <InputGroupInput
                  aria-invalid={
                    values?.message.budget ? "true" : "false"
                  }
                  id="budget"
                  placeholder="1000"
                  type="number"
                  defaultValue={values?.data?.budget ?? ""}
                  className={cn(
                    values?.message?.budget && "placeholder:text-red-400",
                    "rounded-[3px]"
                  )}
                  min={1}
                  max={10000000}
                  name="budget"
                />
                <InputGroupAddon>
                  <InputGroupText>$</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {(values?.message?.name?.length ?? 0) > 0 && (
                  <p className="text-red-600" role="alert">
                    {values?.message?.budget}
                  </p>
                )}
            </Field>

            {/* Clietn select */}
            <Field
              data-invalid={
               values?.message?.clientId?.length ? "true" : "false"
              }
            >
              <Label htmlFor="client">Client</Label>
              <ClientSelect
                isError={
                 
                  (values?.message?.clientId?.length??0) > 0
                }
                clientOptions={clientOptions}
              />
              {(values?.message?.clientId?.length ?? 0) > 0 && (
                <p className="text-red-600" role="alert">
                  {values?.message?.clientId}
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
              {isPending ? "Creating..." : "Create "}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
