
import { Router } from "express";

import { EnrollmentService } from "../application/enrollment.service.js";

import { PrismaEnrollmentRepository } from "../infrastructure/enrollment.repository.impl.js";
import { PrismaEnrollmentReferenceRepository } from "../infrastructure/enrollment-reference.repository.impl.js";

import { EnrollmentController } from "./enrollment.controller.js";

import { validate } from "../../../shared/middlewares/validate.js";

import {
  createEnrollmentSchema,
  updateEnrollmentSchema,
} from "./enrollment.validation.js";

const router = Router();

const enrollmentRepository = new PrismaEnrollmentRepository();
const referenceRepository = new PrismaEnrollmentReferenceRepository();

const enrollmentService = new EnrollmentService(
  enrollmentRepository,
  referenceRepository
);

const enrollmentController = new EnrollmentController(enrollmentService);

router.post(
  "/",
  validate(createEnrollmentSchema),
  enrollmentController.createEnrollment
);

router.get("/", enrollmentController.getAllEnrollments);

router.get("/:id", enrollmentController.getEnrollmentById);

router.put(
  "/:id",
  validate(updateEnrollmentSchema),
  enrollmentController.updateEnrollment
);

router.delete("/:id", enrollmentController.deleteEnrollment);

export default router;
