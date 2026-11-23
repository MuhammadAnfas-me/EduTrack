import {z} from "zod"

export const createInstructor = z.object({
    name : z.string().min(2, "Name must be contain at lease 2 characters"),
    email : z.string().email("Invalid email address")
})

export const updateInstructorSchema = z
  .object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
  }).refine((data)=> Object.keys(data).length > 0, {
    message : "At least one field must be provided",
  })