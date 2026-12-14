"use client"

import { ROUTES } from "@/app/constants/routes"
import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import Link from "next/link"
import { usePathname } from "next/navigation"

const ProjectBreadcrumb = ({path,name:projectName}:{path:string,name:string}) => {
  const pathname = usePathname()

  return (
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink render={<Link href={ROUTES.PROJECTS}></Link>}>
          {pathname.split("/")[1]}
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink render={<Link href={ROUTES.PROJECT_DETAIL(path)}>{projectName}</Link>}>
          {pathname.split("/")[2]}
        </BreadcrumbLink>
      </BreadcrumbItem>
    </BreadcrumbList>
  )
}

export default ProjectBreadcrumb