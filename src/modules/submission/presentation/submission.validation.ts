
import { z } from "zod";

export const createSubmissionSchema = z.object({
  studentId: z.number().int().positive(),

  assignmentId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid assignment ID"),

  content: z.string().min(1, "Submission content is required"),

  status: z
    .enum(["SUBMITTED", "REVIEWED", "LATE"])
    .optional(),
});

export const updateSubmissionSchema = z
  .object({
    content: z.string().min(1).optional(),

    status: z
      .enum(["SUBMITTED", "REVIEWED", "LATE"])
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });
