import { Prisma } from "@/src/generated/prisma/client"

export const clientPortalSelect = {
  id: true,
  token: true,
  projectId: true,
  isActive: true,
} satisfies Prisma.clientPortalSelect

export type ClientPortalItem = Prisma.clientPortalGetPayload<{
  select: typeof clientPortalSelect
}>

export const clientPortalSelectWithProject = {
  id: true,
  token: true,
  isActive: true,
  project: {
    select: {
      id: true,
      name: true,
      description: true,
      messages: {
        select: {
          id: true,
          title: true,
          description: true,
          pinned: true,
          createdAt: true,
        },
        orderBy: [{ pinned: "desc" }, { createdAt: "desc" }],
      },
      milestones: {
        select: {
          id: true,
          title: true,
          description: true,
          done: true,
        },
        orderBy: [
          { done: "desc" },
          { updatedAt: "asc" },
          { createdAt: "desc" },
        ],
      },
      updates: {
        select: {
          id: true,
          title: true,
          description: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      },
      payments: {
        select: {
          id: true,
          amount: true,
          currency: true,
          note: true,
          status: true,
          paidAt: true,
        },
        orderBy: {
          paidAt: "desc",
        },
      },
      budget: {
        select: {
          totalAmount: true,
        },
      },
    },
  },
} satisfies Prisma.clientPortalSelect

export type clientPortalSelectWithProjectItem = Prisma.clientPortalGetPayload<{
  select: typeof clientPortalSelectWithProject
}>