import { prisma } from "../../../config/prisma.js";

import {
    StudentRepository,
    StudentEntity,
    UpdateStudentInput,
    CreateStudentInput
} from "../domain/student.repository.js"

export class PrismaStudentRepository implements StudentRepository{
    async create(data: CreateStudentInput): Promise<StudentEntity> {
        return await prisma.student.create({
            data
        })
    }

    async findAll(): Promise<StudentEntity[]> {
        return await prisma.student.findMany({
            where : {
                status : "active"
            },
            orderBy : {
                createdAt : "desc"
            }
        })
    }

    async findById(id: number): Promise<StudentEntity | null> {
        return await prisma.student.findUnique({
            where : {id}
        })
    }

    async update(id: number, data: UpdateStudentInput): Promise<StudentEntity | null> {
        const students = await prisma.student.updateMany({
            where : {id},
            data,
        })

        if(students.count === 0){
            return null
        }

        return await this.findById(id)
    }

    async delete(id: number): Promise<StudentEntity | null> {
        const student = await this.findById(id);

        if(!student){
            return null
        }

        await prisma.student.updateMany({
            where : {id},
            data : {
                status : 'inactive'
            }
        })

        return student
    }
}