import {
    AttendanceRepository,
    CreateAttendenceInput,
    AttendanceEntity
} from "../domain/attendence.repository.js"
import { AppError } from "../../../shared/errors/app-error.js"
import { AttendanceReferenceRepository } from "../domain/attendance-reference.repository.js"

export class AttendanceService { 
    constructor(
        private readonly attendanceRepository : AttendanceRepository,
        private readonly referenceRepository : AttendanceReferenceRepository
    ){}

    async createAttendance(
        data : CreateAttendenceInput
    ):Promise<AttendanceEntity>{

        await this.validateReference(data.studentId, data.courseId)
        const date = new Date(data.date)

        const attendanceData = {
            ...data,
            date,
        }

        return await this.attendanceRepository.create(attendanceData)
    }

    async getAttendanceById(id :string): Promise<AttendanceEntity>{
        const attendance = await this.attendanceRepository.findById(id);

        if(!attendance){
            throw new AppError("Attendance record not found", 404);
        }

        return attendance
    }

    async getAllAttendance(): Promise<AttendanceEntity[]>{
        return await this.attendanceRepository.findAll()
    }

    async updateAttendance(
        id : string,
        data : Partial<CreateAttendenceInput>
    ):Promise<AttendanceEntity>{
        const existingAttendence = await this.getAttendanceById(id)

        const studentId = data.studentId ?? existingAttendence.studentId
        const courseId = data.studentId ?? existingAttendence.courseId

        await this.validateReference(studentId, courseId)

        const updateDate = {...data}

        if(data.date){
            const date = new Date(data.date)
            date.setUTCHours(0, 0, 0, 0);
            updateDate.date = date
        }


        const attendace = await this.attendanceRepository.update(id, updateDate)

        if(!attendace) throw new AppError("Attendance record not found", 404);

        return attendace
    }


    async deleteAttemdance(id : string): Promise<AttendanceEntity>{
        const attendance = await this.attendanceRepository.delete(id)

        if(!attendance) throw new Error("Attendance record not fount")

        return attendance
    }

    private async validateReference(studentId :number, courseId : number):Promise<void>{
        const studentExists = await this.referenceRepository.studentExists(studentId)

        if(!studentExists){
            throw new AppError("Student not found", 404)
        }

        const courseExists = await this.referenceRepository.courseExists(courseId)

        if(!courseExists){
            throw new AppError("Course not found", 404)
        }
    }
}