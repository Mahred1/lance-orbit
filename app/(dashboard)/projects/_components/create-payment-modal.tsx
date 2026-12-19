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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "cn"
import { Plus } from "lucide-react"
import { useParams } from "next/navigation"
import { useActionState, useEffect, useState } from "react"
import createPayment from "../actions/create-payment"
import { toast } from "sonner"

export function CreatePaymentModal() {
  const { id } = useParams()
  const [open, setOpen] = useState(false)
  const [state, formAction, isPending] = useActionState(createPayment, null)

  const values = state?.success === "false" ? state : undefined

  useEffect(() => {
    if (state?.success === "true") {
      setOpen(false)
      toast.success(state?.message)
    } else if (state?.success === "false") {
      toast.error(
        state.message?.error ?? "Failed to create payment. Please check the form."
      )
    }
  }, [state])
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <AddButton text="Payment">
            <Plus className="stroke-1" />
          </AddButton>
        }
      />
      <DialogContent className="rounded-sm sm:max-w-sm">
        <form action={formAction}>
          <DialogHeader>
            <DialogTitle>Add Payment</DialogTitle>
            <DialogDescription>
              Record a new payment for this project. Be sure to click Save after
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

            {/* Amount field */}
            <Field
              data-invalid={values?.message?.amount?.length ? "true" : "false"}
            >
              <Label htmlFor="amount">Amount (USD)</Label>
              <Input
                aria-invalid={values?.message.amount ? "true" : "false"}
                required
                type="number"
                min={1}
                step={1}
                defaultValue={values?.data?.amount || ""}
                className={cn(
                  values?.message?.amount && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="amount"
                name="amount"
                placeholder="500"
              />
              {(values?.message?.amount?.length ?? 0) > 0 && (
                <p className="text-red-600" role="alert">
                  {values?.message?.amount}
                </p>
              )}
            </Field>

            {/* Note field */}
            <Field
              data-invalid={values?.message?.note?.length ? "true" : "false"}
            >
              <Label htmlFor="note">Note</Label>
              <Textarea
                aria-invalid={values?.message.note ? "true" : "false"}
                maxLength={500}
                defaultValue={values?.data?.note ?? ""}
                className={cn(
                  values?.message?.note && "placeholder:text-red-400",
                  "rounded-[3px]"
                )}
                id="note"
                name="note"
                placeholder="Payment for milestone one..."
              />
              {(values?.message?.note?.length ?? 0) > 0 && (
                <p className="text-red-600" role="alert">
                  {values?.message?.note}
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
              {isPending ? "Saving.." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
