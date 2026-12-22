import React from 'react'

const PortalLayout = ({children}:{children:Readonly<React.ReactNode>}) => {
  return (
    <div>{children}</div>
  )
}

export default PortalLayout