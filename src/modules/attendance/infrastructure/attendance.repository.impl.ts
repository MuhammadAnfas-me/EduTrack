import { Attendance } from "./attendance.model.js";

import {
    AttendanceRepository,
    AttendanceEntity,
    CreateAttendenceInput
} from "../domain/attendance.repository.js";

export class MongoAttendenceRepositoy implements AttendanceRepository {
    async create(data: CreateAttendenceInput): Promise<AttendanceEntity> {
        const attendence = await Attendance.create(data)

        return {
            id: attendence._id.toString(),
            studentId: attendence.studentId,
            courseId: attendence.courseId,
            date: attendence.date,
            status: attendence.status,
            createdAt: attendence.createdAt,
            updatedAt: attendence.updatedAt,
        }
    }

    async findById(id: string): Promise<AttendanceEntity | null> {
        const attendance = await Attendance.findById(id);


        if (!attendance) return null;

        return {
            id: attendance._id.toString(),
            studentId: attendance.studentId,
            courseId: attendance.courseId,
            date: attendance.date,
            status: attendance.status,
            createdAt: attendance.createdAt,
            updatedAt: attendance.updatedAt,
        }
    }

    async findAll(): Promise<AttendanceEntity[]> {
        const records = await Attendance.find()

        return records.map((attendance) => ({
            id: attendance._id.toString(),
            studentId: attendance.studentId,
            courseId: attendance.courseId,
            date: attendance.date,
            status: attendance.status,
            createdAt: attendance.createdAt,
            updatedAt: attendance.updatedAt
        }))
    }


    async update(id: string, data: Partial<CreateAttendenceInput>): Promise<AttendanceEntity | null> {
        const attendance = await Attendance.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        })

        if (!attendance) return null;

        return {
            id: attendance._id.toString(),
            studentId: attendance.studentId,
            courseId: attendance.courseId,
            date: attendance.date,
            status: attendance.status,
            createdAt: attendance.createdAt,
            updatedAt: attendance.updatedAt,
        }
    }

    async delete(id: string): Promise<AttendanceEntity | null> {
        const attendance = await Attendance.findByIdAndDelete(id);

        if (!attendance) return null;

        return {
            id: attendance._id.toString(),
            studentId: attendance.studentId,
            courseId: attendance.courseId,
            date: attendance.date,
            status: attendance.status,
            createdAt: attendance.createdAt,
            updatedAt: attendance.updatedAt,
        };
    }
}