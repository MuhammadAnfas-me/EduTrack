export interface CourseReferenceRepository {
  instructorExists(id: number): Promise<boolean>;
}