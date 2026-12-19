import { cn } from "cn"
import { SquarePen, Trash } from "lucide-react"
import type { ReactNode } from "react"
type ResourceItemProps = {
  title: string
  description: string
  editAction?: ReactNode
  deleteAction?: ReactNode
}
const ResourceItem = ({
  title,
  description,
  editAction,
  deleteAction,
}: ResourceItemProps) => {
  return (
    <div
      className={cn(
        "flex w-full drop-shadow-sm items-center justify-between rounded-sm border border-gray-300 bg-slate-200 px-4 py-2"
      )}
    >
      {/* title & description */}
      <div className="flex flex-col gap-1">
        <h3 className="text-lo-md font-semibold">{title}</h3>
        <p className="max-w-112.5 text-lo-sm leading-4 text-gray-600">
          {description}
        </p>
      </div>
      {/* actions */}
      <div className="flex gap-4">
        {editAction ?? (
          <button className="flex flex-col items-start cursor-pointer">
            {/* <Pencil className="size-6 stroke-1" /> */}
            <SquarePen className="size-6 stroke-1" />
            <span className="text-lo-xs">Edit</span>
          </button>
        )}
        {deleteAction ?? (
          <button className="flex flex-col items-center cursor-pointer">
            <Trash className="size-6 stroke-rose-600 stroke-1" />
            <span className="text-lo-xs text-rose-600">Delete</span>
          </button>
        )}
      </div>
    </div>
  )
}

export default ResourceItem


