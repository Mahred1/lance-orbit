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

export const messageSelect = {
  id: true,
  title: true,
  description: true,
  pinned: true,
  createdAt: true,
} satisfies Prisma.MessageSelect

export type MessageListItem = Prisma.MessageGetPayload<{
  select: typeof messageSelect
}>

export const milestoneSelect = {
  id: true,
  title: true,
  description: true,
  done: true,
} satisfies Prisma.MilestoneSelect

export type MilestoneListItem = Prisma.MilestoneGetPayload<{
  select: typeof milestoneSelect
}>

export const projectUpdateSelect = {
  id: true,
  title: true,
  description: true,
} satisfies Prisma.projectUpdateSelect

export type ProjectUpdateListItem = Prisma.projectUpdateGetPayload<{
  select: typeof projectUpdateSelect
}>

export const paymentSelect = {
  id: true,
  amount: true,
  currency: true,
  note: true,
  status: true,
  paidAt: true,
} satisfies Prisma.PaymentSelect

export type PaymentListItem = Prisma.PaymentGetPayload<{
  select: typeof paymentSelect
}>