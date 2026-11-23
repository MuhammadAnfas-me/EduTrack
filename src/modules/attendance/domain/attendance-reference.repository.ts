export interface AttendanceReferenceRepository {
    studentExists(id : number): Promise<boolean>;
    courseExists(id: number): Promise<boolean>
}