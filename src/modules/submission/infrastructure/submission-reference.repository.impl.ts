
import mongoose from "mongoose";

import { prisma } from "../../../config/prisma.js";
import { AssignmentModel } from "../../assignment/infrastructure/assignment.model.js";

import { SubmissionReferenceRepository } from "../domain/submission-reference.repository.js";

export class MongoSubmissionReferenceRepository
  implements SubmissionReferenceRepository
{
  async studentExists(id: number): Promise<boolean> {
    const student = await prisma.student.findUnique({
      where: { id },
      select: { id: true },
    });

    return student !== null;
  }

  async assignmentExists(id: string): Promise<boolean> {
    if (!mongoose.isValidObjectId(id)) {
      return false;
    }

    const assignment = await AssignmentModel.findById(id).select("_id");

    return assignment !== null;
  }
}
