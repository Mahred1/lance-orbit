"use client"

import { ROUTES } from "@/app/constants/routes"
import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
  ProgressValue,
} from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

/**
 * Descriptions are always clamped to 3 lines so every card is the same height;
 * the toggle only appears once the text is long enough to actually be cut off.
 */
const COLLAPSE_AFTER = 90

type ProjectCardProps = {
  id:string
  image: string
  title: string
  description: string
  progressValue: number
  clientName: string
  clientLink: string
  date?: Date
}

const ProjectCard = ({
  id,
  image,
  title,
  description,
  progressValue,
  clientLink = "",
  clientName,
  date,
}: ProjectCardProps) => {
  const [expanded, setExpanded] = useState(false)
  const collapsible = description.length > COLLAPSE_AFTER

  return (

     <div className="w-full  min-w-full  h-full flex flex-col  overflow-clip relative rounded-md border-[1.5px] border-gray-200 bg-gray-100 drop-shadow-sm">
      {/* overlay */}
      <Link href={ROUTES.PROJECT_DETAIL(id)} className=" min-w-full min-h-full absolute top-0 left-0 z-1 "/>
      {/* image */}
      <div className="relative h-35 shrink-0">
        <Image
          className="object-cover"
          fill
          src={image}
          alt={"Project Image"}
        ></Image>
      </div>
      {/* content */}
      <div className="flex flex-1 flex-col justify-between gap-6 p-3.5 pt-2">
        {/* header and support */}
        <div className="flex flex-col gap-1">

          <h2 className="line-clamp-2 text-lo-md font-semibold">{title}</h2>
          <p
            className={cn(
              "text-lo-xs text-gray-500 wrap-break-word",
              !expanded && "line-clamp-3",
            )}
          >
            {description}
          </p>
          {collapsible && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="z-2 self-start pr-4 py-1 align text-lo-xs font-medium text-gray-600 hover:text-gray-800"
            >
              {expanded ? "Show less" : "Show more"}
            </button>
          )}
        </div>

        <div className="flex flex-col gap-5">
          {/* Progress Bar */}
          <Progress value={progressValue}>
            <ProgressValue />
            <ProgressTrack className="h-2 rounded-full bg-gray-200">
              <ProgressIndicator className={"rounded-full"} />
            </ProgressTrack>
          </Progress>

          {/* Name and date */}
          <div className="flex items-center z-2 justify-between text-lo-xs text-gray-500">
            <Link className="hover:text-gray-600" href={clientLink}>
              {clientName}
            </Link>
            <span>{date?.toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>

  )
}

export default ProjectCard