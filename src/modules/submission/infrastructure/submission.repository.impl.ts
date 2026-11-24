
import {
  SubmissionRepository,
  SubmissionEntity,
  CreateSubmissionInput,
  UpdateSubmissionInput,
} from "../domain/submission.repository.js";

import { SubmissionModel } from "./submission.model.js";

export class MongoSubmissionRepository implements SubmissionRepository {
  async create(data: CreateSubmissionInput): Promise<SubmissionEntity> {
    const submission = await SubmissionModel.create(data);

    return this.toEntity(submission);
  }

  async findAll(): Promise<SubmissionEntity[]> {
    const submissions = await SubmissionModel.find().sort({
      submittedAt: -1,
    });

    return submissions.map((submission) =>
      this.toEntity(submission)
    );
  }

  async findById(id: string): Promise<SubmissionEntity | null> {
    const submission = await SubmissionModel.findById(id);

    if (!submission) return null;

    return this.toEntity(submission);
  }

  async update(
    id: string,
    data: UpdateSubmissionInput
  ): Promise<SubmissionEntity | null> {
    const submission = await SubmissionModel.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!submission) return null;

    return this.toEntity(submission);
  }

  async delete(id: string): Promise<SubmissionEntity | null> {
    const submission = await SubmissionModel.findByIdAndDelete(id);

    if (!submission) return null;

    return this.toEntity(submission);
  }

  private toEntity(submission: any): SubmissionEntity {
    return {
      id: submission._id.toString(),
      studentId: submission.studentId,
      assignmentId: submission.assignmentId,
      content: submission.content,
      submittedAt: submission.submittedAt,
      status: submission.status,
      createdAt: submission.createdAt,
      updatedAt: submission.updatedAt,
    };
  }
}
