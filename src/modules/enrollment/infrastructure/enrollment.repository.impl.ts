import { prisma } from "../../../config/prisma.js";

import {
  EnrollmentRepository,
  CreateEnrollmentInput,
  UpdateEnrollmentInput,
  EnrollmentEntity,
} from "../domain/enrollment.repository.js";

export class PrismaEnrollmentRepository implements EnrollmentRepository {
  async create(data: CreateEnrollmentInput): Promise<EnrollmentEntity> {
    return prisma.enrollment.create({
      data,
    });
  }

  async findAll(): Promise<EnrollmentEntity[]> {
    return prisma.enrollment.findMany({
      orderBy: {
        enrolledAt: "desc",
      },
    });
  }

  async findById(id: number): Promise<EnrollmentEntity | null> {
    return prisma.enrollment.findUnique({
      where: { id },
    });
  }

  async update(
    id: number,
    data: UpdateEnrollmentInput
  ): Promise<EnrollmentEntity | null> {
    const result = await prisma.enrollment.updateMany({
      where: { id },
      data,
    });

    if (result.count === 0) {
      return null;
    }

    return this.findById(id);
  }

  async delete(id: number): Promise<EnrollmentEntity | null> {
    const enrollment = await this.findById(id);

    if (!enrollment) {
      return null;
    }

    await prisma.enrollment.delete({
      where: { id },
    });

    return enrollment;
  }
}