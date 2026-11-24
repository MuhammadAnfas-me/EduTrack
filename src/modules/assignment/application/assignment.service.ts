
import {
  AssignmentRepository,
  CreateAssignmentInput,
  UpdateAssignmentInput,
  AssignmentEntity,
} from "../domain/assignment.repository.js";

import { AssignmentReferenceRepository } from "../domain/assignment-reference.repository.js";
import { AppError } from "../../../shared/errors/app-error.js";

export class AssignmentService {
  constructor(
    private readonly assignmentRepository: AssignmentRepository,
    private readonly referenceRepository: AssignmentReferenceRepository
  ) {}

  private async validateCourse(courseId: number): Promise<void> {
    const exists = await this.referenceRepository.courseExists(courseId);

    if (!exists) {
      throw new AppError("Course not found", 404);
    }
  }

  async createAssignment(
    data: CreateAssignmentInput
  ): Promise<AssignmentEntity> {
    await this.validateCourse(data.courseId);

    return this.assignmentRepository.create(data);
  }

  async getAllAssignments(): Promise<AssignmentEntity[]> {
    return this.assignmentRepository.findAll();
  }

  async getAssignmentById(id: string): Promise<AssignmentEntity> {
    const assignment = await this.assignmentRepository.findById(id);

    if (!assignment) {
      throw new AppError("Assignment not found", 404);
    }

    return assignment;
  }

  async updateAssignment(
    id: string,
    data: UpdateAssignmentInput
  ): Promise<AssignmentEntity> {
    // First, check whether the assignment exists.
    const existingAssignment = await this.getAssignmentById(id);

    // If courseId is being changed, validate the new course.
    if (data.courseId !== undefined) {
      await this.validateCourse(data.courseId);
    }

    const updatedAssignment = await this.assignmentRepository.update(
      id,
      data
    );

    if (!updatedAssignment) {
      throw new AppError("Assignment not found", 404);
    }

    return updatedAssignment;
  }

  async deleteAssignment(id: string): Promise<AssignmentEntity> {
    const assignment = await this.assignmentRepository.delete(id);

    if (!assignment) {
      throw new AppError("Assignment not found", 404);
    }

    return assignment;
  }
}
