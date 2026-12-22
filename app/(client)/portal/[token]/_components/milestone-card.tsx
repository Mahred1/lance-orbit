import { cn } from "cn"
import { CircleCheck } from "lucide-react"

type MilestoneCardProps = {
  title: string
  description: string | null
  done: boolean
  isLast: boolean
}

const MilestoneCard = ({
  title,
  description,
  done,
  isLast,
}: MilestoneCardProps) => {
  return (
    <div className="flex h-fit w-full min-w-[80%] items-start gap-2.5">
      {/* line and check */}
      <div className="relative self-stretch overflow-clip">
        <CircleCheck
          className={cn(
            done ? "fill-green-200 stroke-green-400" : "border-black"
          )}
        />
        {!isLast && (
          <div
            className={cn(
              done ? "border-green-300" : "border-black",
              "absolute top-5.75 left-[45%] h-full border-l-2"
            )}
          />
        )}
      </div>
      {/* content */}
      <div className="w-full">
        <div className="mb-2.5 flex items-start justify-between">
          <h3 className="text-lo-md font-semibold">{title}</h3>
        </div>
        <p className="max-w-[50%] pb-8 text-sm text-gray-500">
          {description ?? "No description"}
        </p>
      </div>
    </div>
  )
}

export default MilestoneCard
