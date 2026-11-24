
import { prisma } from "../../../config/prisma.js";
import { AssignmentReferenceRepository } from "../domain/assignment-reference.repository.js";

export class PrismaAssignmentReferenceRepository
  implements AssignmentReferenceRepository
{
  async courseExists(id: number): Promise<boolean> {
    const course = await prisma.course.findUnique({
      where: { id },
      select: { id: true },
    });

    return course !== null;
  }
}
