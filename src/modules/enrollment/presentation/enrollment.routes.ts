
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

import { authenticate } from "../../../shared/middlewares/auth.middleware.js";
import { authorize } from "../../../shared/middlewares/role.middlware.js";

router.post(
  "/",
  authenticate,
  authorize('ADMIN'),
  validate(createEnrollmentSchema),
  enrollmentController.createEnrollment
);

router.get(
  "/",
  authenticate,
  authorize('ADMIN','USER'),
  enrollmentController.getAllEnrollments
);

router.get(
  "/:id",
  authenticate,
  authorize('ADMIN','USER'),
  enrollmentController.getEnrollmentById
);

router.put(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  validate(updateEnrollmentSchema),
  enrollmentController.updateEnrollment
);

router.delete(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  enrollmentController.deleteEnrollment
);

export default router;
