import { prisma } from "../../../config/prisma.js";
import { AttendanceReferenceRepository } from "../domain/attendance-reference.repository.js";

export class PrismaAttendanceReferenceRepository implements AttendanceReferenceRepository{
    async studentExists(id: number): Promise<boolean> {
        const student = await prisma.student.findUnique({
            where: {id},
            select : {id : true},
        })

        return student !== null
    }

    async courseExists(id: number): Promise<boolean> {
        const course = await prisma.course.findUnique({
            where : {id},
            select : {id : true},
        })


        return course !== null
    }
}
