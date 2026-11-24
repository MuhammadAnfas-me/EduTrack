export interface EnrollmentReferenceRepository {
  studentExists(id: number): Promise<boolean>;
  courseExists(id: number): Promise<boolean>;
}
