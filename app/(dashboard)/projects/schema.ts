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
