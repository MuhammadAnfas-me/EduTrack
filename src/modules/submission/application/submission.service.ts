
import {
  SubmissionRepository,
  CreateSubmissionInput,
  UpdateSubmissionInput,
  SubmissionEntity,
} from "../domain/submission.repository.js";

import { SubmissionReferenceRepository } from "../domain/submission-reference.repository.js";

import { AppError } from "../../../shared/errors/app-error.js";

export class SubmissionService {
  constructor(
    private readonly submissionRepository: SubmissionRepository,
    private readonly referenceRepository: SubmissionReferenceRepository
  ) {}

  async createSubmission(
    data: CreateSubmissionInput
  ): Promise<SubmissionEntity> {
    const studentExists =
      await this.referenceRepository.studentExists(data.studentId);

    if (!studentExists) {
      throw new AppError("Student not found", 404);
    }

    const assignmentExists =
      await this.referenceRepository.assignmentExists(data.assignmentId);

    if (!assignmentExists) {
      throw new AppError("Assignment not found", 404);
    }

    return this.submissionRepository.create(data);
  }

  async getAllSubmissions(): Promise<SubmissionEntity[]> {
    return this.submissionRepository.findAll();
  }

  async getSubmissionById(id: string): Promise<SubmissionEntity> {
    const submission = await this.submissionRepository.findById(id);

    if (!submission) {
      throw new AppError("Submission not found", 404);
    }

    return submission;
  }

  async updateSubmission(
    id: string,
    data: UpdateSubmissionInput
  ): Promise<SubmissionEntity> {
    const submission = await this.submissionRepository.update(id, data);

    if (!submission) {
      throw new AppError("Submission not found", 404);
    }

    return submission;
  }

  async deleteSubmission(id: string): Promise<SubmissionEntity> {
    const submission = await this.submissionRepository.delete(id);

    if (!submission) {
      throw new AppError("Submission not found", 404);
    }

    return submission;
  }
}
