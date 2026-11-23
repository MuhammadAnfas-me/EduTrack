import {z} from "zod"

export const CreateStudent = z.object({
    name : z.string().min(2, "Name must be contain at least 2 characters"),
    email : z.string().email("Invalid email addresss"),
    phone : z.string().optional()
})

export const updateStudentSchema = z.object({
  name: z.string().min(2, "Name must contain at least 2 characters").optional(),

  email: z.string().email("Invalid email address").optional(),

  phone: z.string().nullable().optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "At least one field must be provided",
  }
);