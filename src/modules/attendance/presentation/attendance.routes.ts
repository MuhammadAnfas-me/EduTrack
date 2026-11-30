import { Router } from "express";
import { authenticate } from "../../../shared/middlewares/auth.middleware.js";
import { authorize } from "../../../shared/middlewares/role.middlware.js";
import { validate } from "../../../shared/middlewares/validate.js";
import { createAttendanceSchema, updateAttendanceSchema } from "./attendance.validation.js";
import { AttendanceController } from "./attendance.controller.js";
import { AttendanceService } from "../application/attendance.service.js";
import { MongoAttendenceRepositoy } from "../infrastructure/attendance.repository.impl.js";
import { PrismaAttendanceReferenceRepository } from "../infrastructure/attendance-reference.repository.impl.js";

const router = Router();

const attendanceRepository = new MongoAttendenceRepositoy();
const attendanceReferenceRepository = new PrismaAttendanceReferenceRepository();
const attendanceService = new AttendanceService(attendanceRepository, attendanceReferenceRepository);
const attendanceController = new AttendanceController(attendanceService);

// CREATE (ADMIN only)
router.post(
  "/",
  authenticate,
  authorize('ADMIN'),
  validate(createAttendanceSchema),
  attendanceController.createAttendance
);

// READ ALL (ADMIN & USER)
router.get(
  "/",
  authenticate,
  authorize('ADMIN', 'USER'),
  attendanceController.getAllAttendance
);

// READ ONE (ADMIN & USER)
router.get(
  "/:id",
  authenticate,
  authorize('ADMIN', 'USER'),
  attendanceController.getAttendanceById
);

// UPDATE (ADMIN only)
router.put(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  validate(updateAttendanceSchema),
  attendanceController.updateAttendance
);

// DELETE (ADMIN only)
router.delete(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  attendanceController.deleteAttendance
);

export default router;
