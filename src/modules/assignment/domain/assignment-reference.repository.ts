
export interface AssignmentReferenceRepository {
  courseExists(id: number): Promise<boolean>;
}
