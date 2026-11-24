
import {
  AssignmentRepository,
  AssignmentEntity,
  CreateAssignmentInput,
  UpdateAssignmentInput,
} from "../domain/assignment.repository.js";

import { AssignmentModel } from "./assignment.model.js";

export class MongoAssignmentRepository implements AssignmentRepository {
  async create(data: CreateAssignmentInput): Promise<AssignmentEntity> {
    const assignment = await AssignmentModel.create(data);
    return this.toEntity(assignment);
  }

  async findAll(): Promise<AssignmentEntity[]> {
    const assignments = await AssignmentModel.find().sort({
      createdAt: -1,
    });

    return assignments.map((assignment) => this.toEntity(assignment));
  }

  async findById(id: string): Promise<AssignmentEntity | null> {
    const assignment = await AssignmentModel.findById(id);

    if (!assignment) return null;

    return this.toEntity(assignment);
  }

  async update(
    id: string,
    data: UpdateAssignmentInput
  ): Promise<AssignmentEntity | null> {
    const assignment = await AssignmentModel.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!assignment) return null;

    return this.toEntity(assignment);
  }

  async delete(id: string): Promise<AssignmentEntity | null> {
    const assignment = await AssignmentModel.findByIdAndDelete(id);

    if (!assignment) return null;

    return this.toEntity(assignment);
  }

  private toEntity(assignment: any): AssignmentEntity {
    return {
      id: assignment._id.toString(),
      title: assignment.title,
      description: assignment.description,
      courseId: assignment.courseId,
      dueDate: assignment.dueDate,
      createdAt: assignment.createdAt,
      updatedAt: assignment.updatedAt,
    };
  }
}
