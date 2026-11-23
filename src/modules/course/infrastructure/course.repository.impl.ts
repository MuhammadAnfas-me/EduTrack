import { prisma } from "../../../config/prisma.js";

import {
  CourseRepository,
  CreateCourseInput,
  UpdateCourseInput,
  CourseEntity,
} from "../domain/course.repository.js";
import { CourseReferenceRepository } from "../domain/course-reference.repository.impl.js";

export class PrismaCourseReferenceRepository
  implements CourseReferenceRepository
{
  async instructorExists(id: number): Promise<boolean> {
    const instructor = await prisma.instructor.findUnique({
      where: { id },
      select: { id: true },
    });

    return instructor !== null;
  }
}

export class PrismaCourseRepository implements CourseRepository {
  async create(data: CreateCourseInput): Promise<CourseEntity> {
    return await prisma.course.create({
      data,
    });
  }

  async findAll(): Promise<CourseEntity[]> {
    return await prisma.course.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id: number): Promise<CourseEntity | null> {
    return await prisma.course.findUnique({
      where: { id },
    });
  }

  async update(
    id: number,
    data: UpdateCourseInput
  ): Promise<CourseEntity | null> {
    const result = await prisma.course.updateMany({
      where: { id },
      data,
    });

    if (result.count === 0) {
      return null;
    }

    return await this.findById(id);
  }

  async delete(id: number): Promise<CourseEntity | null> {
    const course = await this.findById(id);

    if (!course) {
      return null;
    }

    await prisma.course.delete({
      where: { id },
    });

    return course;
  }
}