import {
    CreateInstructorInput,
    UpdateInstructorInput,
    InstructorEntity,
    InstructorRepository
} from "../domain/instructor.repository.js"
import { AppError } from "../../../shared/errors/app-error.js"

export class InstructorService {
    constructor(
        private readonly instructorRepository: InstructorRepository
    ) { }

    async createInstructor(data: CreateInstructorInput): Promise<InstructorEntity> {
        return await this.instructorRepository.create(data)
    }

    async getAllInstructors(): Promise<InstructorEntity[]> {
        return await this.instructorRepository.findAll()
    }

    async getInstructorById(id: number): Promise<InstructorEntity> {
        const instructor = await this.instructorRepository.findById(id)

        if (!instructor) {
            throw new AppError("Instructor not found", 404)
        }

        return instructor
    }

    async updateInstructor(id: number, data: UpdateInstructorInput): Promise<InstructorEntity> {
        const instructor = await this.instructorRepository.update(id, data)

        if (!instructor) {
            throw new AppError("Instructor not found", 404)
        }

        return instructor
    }

    async deleteInstructor(
        id: number
    ): Promise<InstructorEntity> {
        const instructor = await this.instructorRepository.delete(id);

        if (!instructor) {
            throw new AppError("Instructor not found", 404);
        }

        return instructor;
    }
}