import { Router } from "express";

import { StudentController } from "./student.controller.js"
import { StudentService } from "../application/student.service.js";
import { StudentRepository } from "../domain/student.repository.js";
import { PrismaStudentRepository } from "../infrastructure/student.repository.impl.js";
import { MongoStudentDeletionReferenceRepository } from "../infrastructure/student-deletion-reference.repository.impl.js";

import { authenticate } from "../../../shared/middlewares/auth.middleware.js";
import { authorize } from "../../../shared/middlewares/role.middlware.js";

const router = Router()

const studentRepository = new PrismaStudentRepository()
const studentDeletionReferenceRepository = new MongoStudentDeletionReferenceRepository()
const studentService = new StudentService(studentRepository, studentDeletionReferenceRepository)
const studentController = new StudentController(studentService)


router.get("/",authenticate, authorize("ADMIN", "USER"), studentController.getAllStudents)
router.get("/:id",authenticate, authorize("ADMIN","USER"), studentController.getStudentById)

router.post("/",authenticate, authorize("ADMIN"), studentController.createStudent)
router.put("/:id",authenticate, authorize("ADMIN"), studentController.updateStudent)
router.delete("/:id",authenticate, authorize("ADMIN"), studentController.deleteStudent)

export default router