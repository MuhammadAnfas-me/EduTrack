
export type SubmissionStatus =
  | "SUBMITTED"
  | "REVIEWED"
  | "LATE";

export interface CreateSubmissionInput {
  studentId: number;
  assignmentId: string;
  content: string;
  status?: SubmissionStatus;
}

export interface UpdateSubmissionInput {
  content?: string;
  status?: SubmissionStatus;
}

export interface SubmissionEntity {
  id: string;
  studentId: number;
  assignmentId: string;
  content: string;
  submittedAt: Date;
  status: SubmissionStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubmissionRepository {
  create(data: CreateSubmissionInput): Promise<SubmissionEntity>;

  findAll(): Promise<SubmissionEntity[]>;

  findById(id: string): Promise<SubmissionEntity | null>;

  update(
    id: string,
    data: UpdateSubmissionInput
  ): Promise<SubmissionEntity | null>;

  delete(id: string): Promise<SubmissionEntity | null>;
}
