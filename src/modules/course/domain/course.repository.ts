export interface CreateCourseInput {
  title: string;
  description?: string;
  duration: number;
  instructorId: number;
}

export interface UpdateCourseInput {
  title?: string;
  description?: string | null;
  duration?: number;
  instructorId?: number;
}

export interface CourseEntity {
  id: number;
  title: string;
  description: string | null;
  duration: number;
  instructorId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseRepository {
  create(data: CreateCourseInput): Promise<CourseEntity>;

  findAll(): Promise<CourseEntity[]>;

  findById(id: number): Promise<CourseEntity | null>;

  update(
    id: number,
    data: UpdateCourseInput
  ): Promise<CourseEntity | null>;

  delete(id: number): Promise<CourseEntity | null>;
}