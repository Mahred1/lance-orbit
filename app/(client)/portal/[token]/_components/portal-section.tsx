import React from "react"

const PortalSection = ({
  children,
  title,
}: {
  children?: React.ReactNode
  title: string
}) => {
  return (
    <div className="flex w-full flex-col gap-2.5">
      {/* Title and filter */}
      <div className="flex items-center justify-between">
        <h3 className="text-lo-lg font-medium">{title}</h3>
        {children}
      </div>
      {/* Line break */}
      <div className="w-full rounded-full border-b border-gray-200" />
    </div>
  )
}

export default PortalSection
