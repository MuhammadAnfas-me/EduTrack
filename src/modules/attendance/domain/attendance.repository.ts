
export type AttendenceStatus = "PRESENT" | "ABSENT" | "LATE"

export interface CreateAttendenceInput {
    studentId: number;
    courseId: number;
    date: Date;
    status: "PRESENT" | "ABSENT" | "LATE"
}

export interface AttendanceEntity {
    id: string;
    studentId: number;
    courseId: number;
    date: Date;
    status: AttendenceStatus;
    createdAt: Date;
    updatedAt: Date;
}

export interface AttendanceRepository {
    create(data: CreateAttendenceInput): Promise<AttendanceEntity>;

    findById(id: string): Promise<AttendanceEntity | null>;

    findAll(): Promise<AttendanceEntity[]>;

    update(id: string, data: Partial<CreateAttendenceInput>): Promise<AttendanceEntity | null>

    delete(id: string): Promise<AttendanceEntity | null>
}