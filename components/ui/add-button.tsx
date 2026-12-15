import React from "react"
import { Button } from "./button"

const AddButton = ({
  children,
  text,
}: {
  children?: React.ReactNode
  text: string
}) => {
  return (
    <Button
      className={
        "flex cursor-pointer items-center rounded-full px-4 py-4 font-light text-white"
      }
    >
      <span className="text-lo-sm">{text}</span>
      {children}
    </Button>
  )
}

export default AddButton
