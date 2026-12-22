import { Plus_Jakarta_Sans } from "next/font/google"

import "@/app/globals.css"
import { cn } from "@/lib/utils"
import React from "react"

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-lo-sans",
})

const PortalLayout = ({
  children,
}: {
  children: Readonly<React.ReactNode>
}) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontSans.variable, "lo-sans")}
    >
      <body>
        <main className="min-h-dvh w-full bg-gray-50">{children}</main>
      </body>
    </html>
  )
}

export default PortalLayout
