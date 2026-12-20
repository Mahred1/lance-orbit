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
import editPayment from "../actions/edit-payment"
import { toast } from "sonner"

type EditPaymentModalProps = {
  paymentId: string
  amount: number
  note: string | null
}

export function EditPaymentModal({
  paymentId,
  amount,
  note,
}: EditPaymentModalProps) {
  const { id } = useParams()
  const [open, setOpen] = useState(false)
  const [state, formAction, isPending] = useActionState(editPayment, null)

  const values = state?.success === "false" ? state : undefined

  useEffect(() => {
    if (state?.success === "true") {
      setOpen(false)
      toast.success(state?.message)
    } else if (state?.success === "false") {
      toast.error(
        state.message?.error ?? "Failed to edit payment. Please check the form."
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
            <DialogTitle>Edit Payment</DialogTitle>
            <DialogDescription>
              Update this payment&apos;s details. Be sure to click Edit after
              completing the form.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            {/* Payment ID */}
            <input type="hidden" name="paymentId" value={paymentId} />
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
                defaultValue={values?.data?.amount ?? amount}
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
                defaultValue={values?.data?.note ?? note ?? ""}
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
              {isPending ? "Saving.." : "Edit"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
