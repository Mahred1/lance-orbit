"use client"

import { X } from "lucide-react"
import { useState } from "react"

type MessageCardProps = {
  title?: string
  message?: string
  pinned?: boolean
  onClose?: () => void
}

const MessageCard = ({
  title = "Message",
  message,
  pinned = false,
  onClose,
}: MessageCardProps) => {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <section className="relative drop-shadow-xs m-auto h-fit w-full max-w-230 overflow-clip rounded-[16px] border-[1.5px] border-solid border-gray-200 bg-gray-100 px-8 pt-6 pb-6">
      {!pinned && (
        <button
          type="button"
          aria-label="Dismiss message"
          onClick={() => {
            setDismissed(true)
            onClose?.()
          }}
          className="absolute top-2 right-4 size-6 cursor-pointer"
        >
          <X className="size-5 stroke-gray-500" />
        </button>
      )}

      <h2 className="mb-2 text-lo-xl leading-9 font-medium text-black">
        {title}
      </h2>

      <p className="text-lo-md font-light leading-6 text-gray-600">{message}</p>
    </section>
  )
}

export default MessageCard
