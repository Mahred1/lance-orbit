import "server-only"
import { projectDetailSelect, ProjectDetail } from "@/app/types/project.types"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"

export const getProject = async (
  projectId: string
): Promise<ProjectDetail | null> => {
  try {
    // get the session
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    // verify if the session exists
    if (!session) throw new Error("Not authorized to fetch project")

    // fetch the project and everything attached to it (owned by the user)
    const project = await prisma.project.findFirst({
      where: {
        id: projectId,
        ownerId: session.user.id,
      },
      select: projectDetailSelect,
    })

    return project
  } catch (error) {
    console.error("Failed to fetch project:", error)
    throw new Error("Failed to fetch project.")
  }
}
