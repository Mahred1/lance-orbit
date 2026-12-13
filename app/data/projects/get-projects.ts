import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Prisma } from "@/src/generated/prisma/client"
import { headers } from "next/headers"

const projectSelect = {
  id:true,
  name: true,
  description: true,
  createdAt: true,
  milestones: {
    select: {
      done: true,
    },
  },
  client: {
    select: {
      name: true,
    },
  },
} satisfies Prisma.ProjectSelect

type ProjectListItems = Prisma.ProjectGetPayload<{
  select: typeof projectSelect
}>

export const getProjects = async (): Promise<ProjectListItems[]> => {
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
  })

  return projects
}
