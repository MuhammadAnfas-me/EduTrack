export interface StudentDeletionReferenceRepository  {
    hasAttendance(studentId: number): Promise<boolean>

    hasSubmissions(studentId: number): Promise<boolean>
}