import { Router } from "express";
import { validate } from "../../../shared/middlewares/validate.js";
import {
    createAttendanceSchema,
    updateAttendanceSchema
} from "./attendance.validation.js"

import { AttendanceController } from "./attendance.controller.js";
import { AttendanceService } from "../application/attendance.service.js";
import { MongoAttendenceRepositoy } from "../infrastructure/attendence.repository.impl.js";
import { PrismaAttendanceReferenceRepository } from "../infrastructure/attendance-reference.repository.impl.js";

const router = Router()

const attendanceRepository = new MongoAttendenceRepositoy()
const attendanceReferenceRepository = new PrismaAttendanceReferenceRepository()
const attendanceService = new AttendanceService(attendanceRepository, attendanceReferenceRepository)
const attendanceController = new AttendanceController(attendanceService)


router.post("/", validate(createAttendanceSchema),
    attendanceController.createAttendance
);

router.get('/', attendanceController.getAllAttendance)

router.get('/:id', attendanceController.getAttendanceById)
router.put('/:id', validate(updateAttendanceSchema),
    attendanceController.updateAttendance
);
router.delete('/:id', attendanceController.deleteAttendance)

export default router