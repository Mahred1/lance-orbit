import { cn } from "cn"
import React from "react"
import { Button } from "./button"

const AddButton = ({
  children,
  text,
  className,
  ...props
}: {
  children?: React.ReactNode
  text: string
} & React.ComponentProps<typeof Button>) => {
  return (
    <Button
      {...props}
      className={cn(
        "flex cursor-pointer items-center rounded-full px-4 py-4 font-light text-white",
        className
      )}
    >
      <span className="text-lo-sm">{text}</span>
      {children}
    </Button>
  )
}

export default AddButton
