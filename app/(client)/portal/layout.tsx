import React from "react"

const PortalLayout = ({
  children,
}: {
  children: Readonly<React.ReactNode>
}) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div>{children}</div>
      </body>
    </html>
  )
}

export default PortalLayout
