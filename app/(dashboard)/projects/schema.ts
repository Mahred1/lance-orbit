import z from "zod"

export const createProjectSchema = z.object({
  name: z.string().min(3, "Name must be atleast three characters long."),
  description: z.string().optional(),
  clientId: z
    .string("This is not a valid client.")
    .nonempty(`Client can't be empty.`),
  budget: z.number().min(1, "Budget can't be empty."),
})

export const createProjectMessage = z.object({
  title: z.string("Title can't be empty."),
  description: z.string("desription can't be empty.").min(3,"Description must be atleast three characters."),
  projectId: z.string("error occured"),
  pinned: z.string().nullable()
})

export const createMilestoneSchema = z.object({
  title: z
    .string("Title can't be empty.")
    .min(1, "Title can't be empty.")
    .min(3, "Title must be atleast three characters long."),
  description: z
    .string()
    .min(3, "Description must be atleast three characters.")
    .optional(),
  done: z.boolean().default(false),
  projectId: z.string("error occured"),
})

export const createPaymentSchema = z.object({
  amount: z.coerce
    .number({ error: "Amount must be a valid number." })
    .int("Amount must be a whole number.")
    .positive("Amount must be greater than zero."),
  note: z
    .string()
    .max(500, "Note must be at most 500 characters.")
    .optional(),
  projectId: z.string("error occured").min(1, "Project id is required."),
})

export const deletePaymentSchema = z.object({
  paymentId: z.string("error occured").min(1, "Payment id is required."),
  projectId: z.string("error occured").min(1, "Project id is required."),
})

export const editPaymentSchema = createPaymentSchema.extend({
  paymentId: z.string("error occured").min(1, "Payment id is required."),
})

export const createUpdateSchema = z.object({
  title: z
    .string("Title can't be empty.")
    .trim()
    .min(1, "Title can't be empty.")
    .min(3, "Title must be atleast three characters long.")
    .max(100, "Title must be at most 100 characters."),
  description: z
    .string()
    .trim()
    .max(1000, "Description must be at most 1000 characters.")
    .optional(),
  projectId: z.string("error occured").min(1, "Project id is required."),
})

export const editUpdateSchema = createUpdateSchema.extend({
  updateId: z.string("error occured").min(1, "Update id is required."),
})

export const deleteUpdateSchema = z.object({
  updateId: z.string("error occured").min(1, "Update id is required."),
  projectId: z.string("error occured").min(1, "Project id is required."),
})

export const createClientPortalSchema = z.object({
  projectId: z.string("error occured").min(1, "Project id is required."),
})

export const updatePortalSchema = z.object({
  portalId: z.string("error occured").min(1, "Portal id is required."),
  projectId: z.string("error occured").min(1, "Project id is required."),
  isActive: z
    .enum(["true", "false"], "Portal access must be either true or false.")
    .transform((value) => value === "true"),
})

export const deleteClientPortalSchema = z.object({
  portalId: z.string("error occured").min(1, "Portal id is required."),
  projectId: z.string("error occured").min(1, "Project id is required."),
})