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
import { Client } from "@/src/generated/prisma/client"
import { Plus } from "lucide-react"
import { ClientSelect } from "./client-select"

type ProjectCreateModalProps = Pick<Client, "id" | "name">

export function ProjectCreateModal({
  clientOptions,
}: {
  clientOptions: ProjectCreateModalProps[]
}) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <AddButton text="Create">
            <Plus className="stroke-1" />
          </AddButton>
        }
      />
      <DialogContent className="rounded-sm sm:max-w-sm">
        <form>
          <DialogHeader>
            <DialogTitle>Create Project</DialogTitle>
            <DialogDescription>
              Create a new project to begin managing. Be sure to click Save
              after completing the forms.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name">Name</Label>
              <Input
                required
                type="text"
                minLength={3}
                className={"rounded-[3px]"}
                id="name"
                name="name"
                placeholder="Landing page"
              />
            </Field>
            <Field>
              <Label htmlFor="description">Description</Label>
              <Input
                required
                className={"rounded-[3px]"}
                id="description"
                name="description"
                type="text"
                minLength={3}

                placeholder="Build a landing page for...."
              />
            </Field>
            <Field>
              <Label htmlFor="budget">Budget</Label>
              <InputGroup className={"rounded-[3px]"}>
                <InputGroupInput
                  id="budget"
                  placeholder="1000"
                  type="number"
                  min={1}
                  max={10000000}
                  name="budget"
                />
                <InputGroupAddon>
                  <InputGroupText>$</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </Field>

            <Field>
              <Label htmlFor="client">Client</Label>
              <ClientSelect clientOptions={clientOptions} />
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
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
