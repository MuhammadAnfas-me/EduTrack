import {
    StudentRepository,
    CreateStudentInput,
    UpdateStudentInput,
    StudentEntity
} from "../domain/student.repository.js"

import { AppError } from "../../../shared/errors/app-error.js"

export class StudentService {
    constructor(
        private readonly studentRepository: StudentRepository
    ) { }

    async CreateStudent(data: CreateStudentInput): Promise<StudentEntity> {
        return await this.studentRepository.create(data);
    }

    async getAllStudents(): Promise<StudentEntity[]> {
        return await this.studentRepository.findAll()
    }

    async getStudentById(id: number): Promise<StudentEntity> {
        const student = await this.studentRepository.findById(id)

        if (!student) {
            throw new AppError("Student not found", 404);
        }

        return student;
    }

    async updateStudent(id: number, data: UpdateStudentInput): Promise<StudentEntity> {
        const student = await this.studentRepository.update(id, data)

        if (!student) {
            throw new AppError("Student not found", 404)
        }

        return student
    }

    async deleteStudent(id: number): Promise<StudentEntity> {
        const student = await this.studentRepository.delete(id);

        if (!student) {
            throw new AppError("Student not found", 404);
        }

        return student;
    }
}