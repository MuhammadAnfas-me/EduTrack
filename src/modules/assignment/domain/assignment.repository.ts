
export type AssignmentEntity = {
  id: string;
  title: string;
  description: string;
  courseId: number;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
};

export interface CreateAssignmentInput {
  title: string;
  description: string;
  courseId: number;
  dueDate: Date;
}

export interface UpdateAssignmentInput {
  title?: string;
  description?: string;
  courseId?: number;
  dueDate?: Date;
}

export interface AssignmentRepository {
  create(data: CreateAssignmentInput): Promise<AssignmentEntity>;

  findAll(): Promise<AssignmentEntity[]>;

  findById(id: string): Promise<AssignmentEntity | null>;

  update(
    id: string,
    data: UpdateAssignmentInput
  ): Promise<AssignmentEntity | null>;

  delete(id: string): Promise<AssignmentEntity | null>;
}
