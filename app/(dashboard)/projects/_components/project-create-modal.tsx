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

type ProjectCreateModalProps = Pick<Client, "id" | "name">

export function ProjectCreateModal({
  clientOptions,
}: {
  clientOptions: ProjectCreateModalProps[]
}) {
  const [state, formAction, isPending] = useActionState(createProject, null)
  const [open,setOpen]= useState(false)

  useEffect(()=>{
    if(state?.sucess ==="true"){
      setOpen(false)
    }
  },[state])
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <AddButton text="Create">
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
            {/* Name field */}
            <Field
              data-invalid={
                state?.sucess === "false" && state.message?.name?.length > 0
              }
            >
              <Label htmlFor="name">Name</Label>
              <Input
                aria-invalid={
                  state?.sucess === "false" &&
                  Object.hasOwn(state.message, "name")
                }
                // required
                type="text"
                defaultValue={state?.data?.name ?? ""}

                // minLength={3}
                className={cn(
                  state?.sucess === "false" && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="name"
                name="name"
                placeholder="Landing page"
              />
              {state?.sucess === "false" && state.message?.name?.length > 0 && (
                <p className="text-red-600" role="alert">
                  {state.message?.name}
                </p>
              )}
            </Field>

            {/* description field */}
            <Field
              data-invalid={
                state?.sucess === "false" &&
                state.message?.description?.length > 0
              }
            >
              <Label htmlFor="description">Description</Label>
              <Input
                aria-invalid={
                  state?.sucess === "false" &&
                  Object.hasOwn(state.message, "description")
                }
                // required
                className={cn(
                  state?.sucess === "false" && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="description"
                name="description"
                type="text"
                // minLength={3}
                defaultValue={state?.data?.description ?? ""}
                placeholder="Build a landing page for...."
              />
              {state?.sucess === "false" &&
                state.message?.description?.length > 0 && (
                  <p className="text-red-600" role="alert">
                    {state.message?.description}
                  </p>
                )}
            </Field>

            {/* budget field */}
            <Field
              data-invalid={
                state?.sucess === "false" && state.message?.budget?.length > 0
              }
            >
              <Label htmlFor="budget">Budget</Label>
              <InputGroup className={"rounded-[3px]"}>
                <InputGroupInput
                  aria-invalid={
                    state?.sucess === "false" &&
                    Object.hasOwn(state.message, "budget")
                  }
                  id="budget"
                  placeholder="1000"
                  type="number"
                  defaultValue={state?.data?.budget ?? ""}
                  className={cn(
                    state?.sucess === "false" && "placeholder:text-red-400",
                    "rounded-[3px]"
                  )}
                  // min={1}
                  // max={10000000}
                  name="budget"
                />
                <InputGroupAddon>
                  <InputGroupText>$</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {state?.sucess === "false" &&
                state.message?.budget?.length > 0 && (
                  <p className="text-red-600" role="alert">
                    {state.message?.budget}
                  </p>
                )}
            </Field>

            {/* Clietn select */}
            <Field
              data-invalid={
                state?.sucess === "false" && state.message?.clientId?.length > 0
              }
            >
              <Label htmlFor="client">Client</Label>
              <ClientSelect
                isError={
                  state?.sucess === "false" &&
                  state.message?.clientId?.length > 0
                }
                clientOptions={clientOptions}
              />
              {state?.sucess === "false" && state.message?.clientId && (
                <p className="text-red-600" role="alert">
                  {state.message?.clientId}
                </p>
              )}
            </Field>
          </FieldGroup>
          <DialogFooter>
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
