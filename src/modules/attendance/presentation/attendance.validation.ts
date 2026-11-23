import {z} from "zod"

export const createAttendanceSchema = z.object({
    studentId : z.number().int().positive(),

    courseId : z.number().int().positive(),
    date : z.coerce.date(),
    status : z.enum(["PRESENT", "ABSENT", "LATE"])
})


export const updateAttendanceSchema = z.object({
  studentId: z.number().int().positive().optional(),

  courseId: z.number().int().positive().optional(),

  date: z.coerce.date().optional(),

  status: z.enum(["PRESENT", "ABSENT", "LATE"]).optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "At least one field must be provided",
  }
);