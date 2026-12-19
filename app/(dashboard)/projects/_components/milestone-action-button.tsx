"use client"
import { Button } from "@/components/ui/button"
import { cn } from "cn"
import { CircleCheck, Trash, Undo2 } from "lucide-react"
import { useParams } from "next/navigation"
import completeMilestone from "../actions/complete-milestone"
import undoMilestone from "../actions/undo-milestone"
import removeMilestone from "../actions/remove-milestone"

type MilestoneActionProps = {
  type: "remove" | "undo" | "complete"
  id: string
}

const actionConfig = {
  remove: {
    style: "bg-red-100 border-red-200 text-rose-600 hover:bg-red-200",
    icon: <Trash className="size-3" strokeWidth={1} size={12} />,
    label: "Remove",
  },
  undo: {
    style: "bg-gray-100 border-gray-300 text-gray-600 hover:bg-gray-200",
    icon: <Undo2 className="size-3" strokeWidth={1} size={12} />,
    label: "Undo",
  },
  complete: {
    style: "bg-black border-black text-white",
    icon: <CircleCheck className="size-3" strokeWidth={1} size={12} />,
    label: "Complete",
  },
}

const MilestoneActionButton = ({
  type,
  id: milestoneId,
}: MilestoneActionProps) => {


  const { id } = useParams()
  const projectId = id?.toString() ?? ""

   async function handleMilestoneAction(){

    switch (type) {
      case 'complete':
        await completeMilestone(projectId,milestoneId)
        break;
    
      case 'undo':
        await undoMilestone(projectId,milestoneId)
        break;
      case 'remove':
        await removeMilestone(projectId,milestoneId)
        break;
    
      default:
          throw new Error(`Unknown type: ${type}`);
        break;
    }
  }
  return (
    <Button
      onClick={() => handleMilestoneAction()}
      className={cn(
        actionConfig[type].style,
        "flex items-center gap-1 rounded-full border px-4 py-2"
      )}
    >
      {actionConfig[type].icon}
      <span className={cn("cursor-pointer text-lo-xs font-lo-regular")}>
        {actionConfig[type].label}
      </span>
    </Button>
  )
}

export default MilestoneActionButton
