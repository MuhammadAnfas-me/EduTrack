import {
  EnrollmentRepository,
  CreateEnrollmentInput,
  UpdateEnrollmentInput,
  EnrollmentEntity,
} from "../domain/enrollment.repository.js";

import { EnrollmentReferenceRepository } from "../domain/enrollment-reference.repository.js";
import { AppError } from "../../../shared/errors/app-error.js";

export class EnrollmentService {
  constructor(
    private readonly enrollmentRepository: EnrollmentRepository,
    private readonly referenceRepository: EnrollmentReferenceRepository
  ) {}

  async createEnrollment(
    data: CreateEnrollmentInput
  ): Promise<EnrollmentEntity> {
    const studentExists = await this.referenceRepository.studentExists(
      data.studentId
    );

    if (!studentExists) {
      throw new AppError("Student not found", 404);
    }

    const courseExists = await this.referenceRepository.courseExists(
      data.courseId
    );

    if (!courseExists) {
      throw new AppError("Course not found", 404);
    }

    return this.enrollmentRepository.create(data);
  }

  async getAllEnrollments(): Promise<EnrollmentEntity[]> {
    return this.enrollmentRepository.findAll();
  }

  async getEnrollmentById(id: number): Promise<EnrollmentEntity> {
    const enrollment = await this.enrollmentRepository.findById(id);

    if (!enrollment) {
      throw new AppError("Enrollment not found", 404);
    }

    return enrollment;
  }

  async updateEnrollment(
    id: number,
    data: UpdateEnrollmentInput
  ): Promise<EnrollmentEntity> {
    const enrollment = await this.enrollmentRepository.update(id, data);

    if (!enrollment) {
      throw new AppError("Enrollment not found", 404);
    }

    return enrollment;
  }

  async deleteEnrollment(id: number): Promise<EnrollmentEntity> {
    const enrollment = await this.enrollmentRepository.delete(id);

    if (!enrollment) {
      throw new AppError("Enrollment not found", 404);
    }

    return enrollment;
  }
}