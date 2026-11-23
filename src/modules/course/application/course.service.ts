import {
    CourseRepository,
    CreateCourseInput,
    UpdateCourseInput,
    CourseEntity,
} from "../domain/course.repository.js";
import { CourseReferenceRepository } from "../domain/course-reference.repository.impl.js";
import { AppError } from "../../../shared/errors/app-error.js";

export class CourseService {
    constructor(
        private readonly courseRepository: CourseRepository,
        private readonly referenceRepository: CourseReferenceRepository
    ) { }

    async createCourse(data: CreateCourseInput): Promise<CourseEntity> {
        await this.validateInstructor(data.instructorId);
        return await this.courseRepository.create(data);
    }

    async getAllCourses(): Promise<CourseEntity[]> {
        return await this.courseRepository.findAll();
    }

    async getCourseById(id: number): Promise<CourseEntity> {
        const course = await this.courseRepository.findById(id);

        if (!course) {
            throw new AppError("Course not found", 404);
        }

        return course;
    }

    async updateCourse(
        id: number,
        data: UpdateCourseInput
    ): Promise<CourseEntity> {
        const existingCourse = await this.getCourseById(id);

        const instructorId = data.instructorId ?? existingCourse.instructorId;

        await this.validateInstructor(instructorId);
        const course = await this.courseRepository.update(id, data);

        if (!course) {
            throw new AppError("Course not found", 404);
        }

        return course;
    }

    async deleteCourse(id: number): Promise<CourseEntity> {
        const course = await this.courseRepository.delete(id);

        if (!course) {
            throw new AppError("Course not found", 404);
        }

        return course;
    }

    private async validateInstructor(instructorId: number): Promise<void> {
        const instructorExists =
            await this.referenceRepository.instructorExists(instructorId);

        if (!instructorExists) {
            throw new AppError("Instructor not found", 404);
        }
    }
}