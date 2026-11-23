import { z } from "zod";

export const createCourseSchema = z.object({
  title: z.string().min(2, "Title must contain at least 2 characters"),

  description: z.string().optional(),

  duration: z.number().int().positive("Duration must be a positive number"),

  instructorId: z.number().int().positive("Instructor ID must be a positive number"),
});

export const updateCourseSchema = z.object({
  title: z.string().min(2, "Title must contain at least 2 characters").optional(),

  description: z.string().nullable().optional(),

  duration: z.number().int().positive("Duration must be a positive number").optional(),

  instructorId: z.number().int().positive("Instructor ID must be a positive number").optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "At least one field must be provided",
  }
);