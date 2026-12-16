import z from "zod";

 export const createProjectSchema = z.object({
    name: z.string().min(3, "Name must be atleast three characters long."),
    description: z
      .string()
      .min(3, "Description must be atleast three characters long."),
    clientId: z.string("This is not a valid client.").nonempty(`Client can't be empty.`),
    budget: z.number().min(1, "Budget can't be empty."),
  })