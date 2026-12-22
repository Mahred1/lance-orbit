import { redirect } from 'next/navigation'
import React from 'react'

const Page = () => {
   const baseURL = process.env.NEXT_PUBLIC_APP_URL
    redirect(`${baseURL}/projects`)
  return (
    <div>Page</div>
  )
}

export default Page