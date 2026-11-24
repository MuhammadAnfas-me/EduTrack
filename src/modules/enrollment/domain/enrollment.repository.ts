
export type EnrollmentStatus =
  | "ACTIVE"
  | "COMPLETED"
  | "CANCELLED";

export interface CreateEnrollmentInput {
  studentId: number;
  courseId: number;
}

export interface UpdateEnrollmentInput {
  status: EnrollmentStatus;
}

export interface EnrollmentEntity {
  id: number;
  studentId: number;
  courseId: number;
  enrolledAt: Date;
  status: EnrollmentStatus;
}

export interface EnrollmentRepository {
  create(data: CreateEnrollmentInput): Promise<EnrollmentEntity>;

  findAll(): Promise<EnrollmentEntity[]>;

  findById(id: number): Promise<EnrollmentEntity | null>;

  update(
    id: number,
    data: UpdateEnrollmentInput
  ): Promise<EnrollmentEntity | null>;

  delete(id: number): Promise<EnrollmentEntity | null>;
}
