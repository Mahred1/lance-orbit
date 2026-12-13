import { Prisma } from "@/src/generated/prisma/client"

export const projectSelect = {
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

export type ProjectListItems = Prisma.ProjectGetPayload<{
  select: typeof projectSelect
}>