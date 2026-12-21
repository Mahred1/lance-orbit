"use client"
import AddButton from "@/components/ui/add-button"
import { Plus } from "lucide-react"
import { useActionState, useEffect } from "react"
import { toast } from "sonner"
import createClientPortal from "../actions/create-client-portal"

const CreateClientPortal = ({ projectId ,className}: { projectId: string,className?:string }) => {
  const [state, formAction, isPending] = useActionState(
    createClientPortal,
    null
  )

  useEffect(() => {
    if (state?.success === "true") {
      toast.success(state.message ?? "Client portal create.")
      console.log(state)
    } else if (state?.success === "false") {
      toast.error(state.message?.error ?? "Failed to create the client portal.")
    }
  }, [state])
  return (
    <form action={formAction} className={className}>
      <input name="projectId" type="hidden" value={projectId}></input>
      <AddButton
        type="submit"
        disabled={isPending}
        text={`${isPending ? "Creating..." : "Client Portal"}`}
      >
        <Plus />
      </AddButton>
    </form>
  )
}

export default CreateClientPortal
