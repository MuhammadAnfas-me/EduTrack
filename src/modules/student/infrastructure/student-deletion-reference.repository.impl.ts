import { Attendance } from "../../attendance/infrastructure/attendance.model.js";
import { SubmissionModel } from "../../submission/infrastructure/submission.model.js";

import { StudentDeletionReferenceRepository } from "../domain/student-deletion-reference.repository.js";

export class MongoStudentDeletionReferenceRepository
    implements StudentDeletionReferenceRepository {

    async hasAttendance(studentId: number): Promise<boolean> {
        const attendance = await Attendance.exists({ studentId });

        return attendance !== null;
    }

    async hasSubmissions(studentId: number): Promise<boolean> {
        const submission = await SubmissionModel.exists({ studentId });

        return submission !== null;
    }
}