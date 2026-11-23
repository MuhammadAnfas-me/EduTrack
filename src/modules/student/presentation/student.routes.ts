import { Router } from "express";

import { StudentController } from "./student.controller.js"
import { StudentService } from "../application/student.service.js";
import { StudentRepository } from "../domain/student.repository.js";
import { PrismaStudentRepository } from "../infrastructure/student.repository.impl.js";

const router = Router()

const studentRepository = new PrismaStudentRepository()
const studentService = new StudentService(studentRepository)
const studentController = new StudentController(studentService)


router.post("/", studentController.createStudent)
router.get("/", studentController.getAllStudents)

router.get("/:id", studentController.getStudentById)
router.put("/:id", studentController.updateStudent)
router.delete("/:id", studentController.deleteStudent)

export default router