
import { z } from "zod";

export const createAssignmentSchema = z.object({
  title: z.string().min(2, "Title must contain at least 2 characters"),
  description: z.string().min(2, "Description is required"),
  courseId: z.number().int().positive(),
  dueDate: z.coerce.date(),
});

export const updateAssignmentSchema = z
  .object({
    title: z.string().min(2).optional(),
    description: z.string().min(2).optional(),
    courseId: z.number().int().positive().optional(),
    dueDate: z.coerce.date().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });
