import { z } from "zod";

export const usernameValidation=z
    .string()
    .min(3, "Username must be at least 3 characters long")
    .max(15, "Username must be at most 15 characters long")
    .regex(/^[a-zA-Z0-9]+$/, "Username must contain only letters and numbers")


export const signUpSchema = z.object({
    username: usernameValidation,
    email: z.email({message: 'Invalid email address'}),
    password:z.string().min(6,{message: "Password must be at least 6 characters long"}),
})