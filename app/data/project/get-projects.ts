import 'server-only'
import { ProjectListItems, projectSelect } from "@/app/types/project.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"


export const getProjects = async (): Promise<ProjectListItems[]> => {
  try {
    // ge the session
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    //verify if the session exists
    if (!session) throw new Error("Not authorized to fetch projects")

    //fetch projects
    const projects = await prisma.project.findMany({
      select: projectSelect,
      where: {
        ownerId: session?.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return projects
  } catch (error) {
    console.error("Failed to fetch projects:", error)
    throw new Error("Failed to fetch projects.")
  }
}
