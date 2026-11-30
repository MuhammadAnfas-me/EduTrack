import { Request, Response, NextFunction } from "express";
import { StudentService } from "../application/student.service.js";


export class StudentController {
    constructor(
        private readonly studentService: StudentService
    ) { }

    createStudent = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const student = await this.studentService.CreateStudent(req.body)

            res.status(201).json({
                success: true,
                message: "Student created successfully",
                data: student
            })
        } catch (error) {
            next(error)
        }
    }

    getAllStudents = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const {startDate, endDate } = req.params
            const students = await this.studentService.getAllStudents()
            
            res.status(200).json({
                success: true,
                data : students
            })
        } catch (error) {
            next(error)
        }
    }

    getStudentById = async (
        req : Request,
        res : Response,
        next : NextFunction
    ) => {
        try {
            const student = await this.studentService.getStudentById(
                Number(req.params.id)
            )

            res.status(200).json({
                success : true,
                data : student
            })
        } catch (error) {
            next(error)
        }
    }


    updateStudent = async (
        req : Request,
        res : Response,
        next : NextFunction    
    ) => {
        try {
            const student = await this.studentService.updateStudent(
                Number(req.params.id),
                req.body
            )

            res.status(200).json({
                success : true,
                message : "Student updated successfully",
                data : student
            })
        } catch (error) {
            next(error)
        }
    }

    deleteStudent = async (
        req: Request,
        res : Response,
        next : NextFunction
    )=>{
        try {
            const student = await this.studentService.deleteStudent(
                Number(req.params.id)
            )

            res.status(200).json({
                success : true,
                message : "Student deleted successfully",
                data : student
            })
        } catch (error) {
            next(error)
        }
    }

}