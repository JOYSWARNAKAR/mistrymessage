import { z } from "zod";

export const signInSchemaSchema = z.object({
   identifier : z.string(),  // email
   password: z.string()
})