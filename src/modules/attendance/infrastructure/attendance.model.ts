import mongoose, { Schema } from "mongoose";



export type AttendenceStatus = "PRESENT" | "ABSENT" | "LATE"

export interface AttendenceDocument {
    studentId: number;
    courseId: number;
    date: Date;
    status: AttendenceStatus;
    createdAt : Date;
    updatedAt : Date;
}


const AttendenceSchema = new Schema<AttendenceDocument>(
    {
        studentId: {
            type: Number,
            required: true,
        },

        courseId: {
            type: Number,
            required: true,
        },

        date: {
            type: Date,
            required: true,
        },

        status: {
            type: String,
            enum: ["PRESENT", "ABSENT", "LATE"],
            required: true,
        },
    },
    {
        timestamps: true,
    }
)


AttendenceSchema.index(
    {studentId : 1, courseId : 1, date : 1},
    {unique : true}
)


export const Attendance = mongoose.model<AttendenceDocument>("Attendence", AttendenceSchema)