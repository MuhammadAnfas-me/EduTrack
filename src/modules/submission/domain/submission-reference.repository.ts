
export interface SubmissionReferenceRepository {
  studentExists(id: number): Promise<boolean>;

  assignmentExists(id: string): Promise<boolean>;
}
