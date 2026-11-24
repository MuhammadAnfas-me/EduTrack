
import { z } from "zod";

export const createEnrollmentSchema = z.object({
  studentId: z.number().int().positive(),
  courseId: z.number().int().positive(),
});

export const updateEnrollmentSchema = z.object({
  status: z.enum(["ACTIVE", "COMPLETED", "CANCELLED"]),
});
