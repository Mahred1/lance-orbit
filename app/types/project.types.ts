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

export const projectSelect = {
  id: true,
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
      id: true,
      name: true,
    },
  },
  clientPortal: {
    select: clientPortalSelect,
  },
} satisfies Prisma.ProjectSelect

export type ProjectListItems = Prisma.ProjectGetPayload<{
  select: typeof projectSelect
}>

export const projectDetailSelect = {
  id: true,
  name: true,
  description: true,
  createdAt: true,
  client: {
    select: {
      name: true,
    },
  },
  clientPortal: {
    select: clientPortalSelect,
  },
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
    orderBy: [{ done: "desc" },{updatedAt:"asc"}, { createdAt: "desc" }],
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
} satisfies Prisma.ProjectSelect

export type ProjectDetail = Prisma.ProjectGetPayload<{
  select: typeof projectDetailSelect
}>
