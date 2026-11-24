import { prisma } from "../../../config/prisma.js";
import { EnrollmentReferenceRepository } from "../domain/enrollment-reference.repository.js";

export class PrismaEnrollmentReferenceRepository
  implements EnrollmentReferenceRepository
{
  async studentExists(id: number): Promise<boolean> {
    const student = await prisma.student.findUnique({
      where: { id },
      select: { id: true },
    });

    return student !== null;
  }

  async courseExists(id: number): Promise<boolean> {
    const course = await prisma.course.findUnique({
      where: { id },
      select: { id: true },
    });

    return course !== null;
  }
}