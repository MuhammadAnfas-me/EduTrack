import {prisma} from "../../../config/prisma.js"

import {
    CreateInstructorInput,
    UpdateInstructorInput,
    InstructorEntity,
    InstructorRepository
} from "../domain/instructor.repository.js"

export class PrismaInstructorRepository implements InstructorRepository{
    async create(data: CreateInstructorInput): Promise<InstructorEntity> {
        return await prisma.instructor.create({data})
    }

    async findAll(): Promise<InstructorEntity[]> {
        return await prisma.instructor.findMany({
            orderBy : {
                createdAt : "desc"
            }
        })
    }

    async findById(id: number): Promise<InstructorEntity | null> {
        return await prisma.instructor.findUnique({
            where : {id}
        })
    }

    async update(id: number, data: UpdateInstructorInput): Promise<InstructorEntity | null> {
        const instructor = await prisma.instructor.updateMany({
            where : {id},
            data
        })

        if(instructor.count === 0){
            return null
        }

        return await this.findById(id)
    }

    async delete(id: number): Promise<InstructorEntity | null> {
        
        const instructor = await this.findById(id)

        if(!instructor){
            return null
        }
        await prisma.instructor.delete({
            where : {id}
        })

        return instructor
    }

}

