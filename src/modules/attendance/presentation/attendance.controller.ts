import { Request, Response, NextFunction } from "express";
import { AttendanceService } from "../application/attendance.service.js";


export class AttendanceController {
    constructor(
        private readonly attendanceService: AttendanceService
    ) { }

    createAttendance = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const attendace = await this.attendanceService.createAttendance(req.body);

            res.status(201).json({
                success : true,
                message : "Attendance created successfully",
                data : attendace
            })
        } catch (error) {
            next(error)
        }
    }

    getAllAttendance = async (
        req : Request,
        res : Response,
        next : NextFunction
    )=>{
        try {
            const attendace = await this.attendanceService.getAllAttendance()

            res.status(201).json({
                success : true,
                data : attendace
            })
        } catch (error) {
            next(error)
        }
    }

    getAttendanceById = async (
        req : Request,
        res : Response,
        next : NextFunction
    )=>{
        try {
            const attendance = await this.attendanceService.getAttendanceById(
                String(req.params.id)
            )

            res.status(200).json({
                success : true,
                data : attendance
            })
        } catch (error) {
            next(error)
        }
    }

    updateAttendance = async (
        req : Request,
        res : Response,
        next : NextFunction
    )=>{
        try {
            const attendace = await this.attendanceService.updateAttendance(
                String(req.params.id),
                req.body
            )

            res.status(200).json({
                success : true,
                message : "Attendance updated successfully",
                data : attendace
            })
        } catch (error) {
            next(error)
        }
    }

    deleteAttendance = async (
        req: Request,
        res : Response,
        next : NextFunction
    )=>{
        try {
            const attendance = await this.attendanceService.deleteAttemdance(
                String(req.params.id)
            )

            res.status(200).json({
                success : true,
                message : "Attendance deleted successfully",
                data : attendance
            })
        } catch (error) {
            next(error)
        }
    }
}