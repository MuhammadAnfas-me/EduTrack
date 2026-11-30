import { Router } from "express";

import { PrismaInstructorRepository } from "../infrastructure/instructor.repository.impl.js";
import { InstructorService } from "../application/instructor.service.js";
import { InstructorController } from "./instructor.controller.js";

import { authenticate } from "../../../shared/middlewares/auth.middleware.js";
import { authorize } from "../../../shared/middlewares/role.middlware.js";
import { createInstructor, updateInstructorSchema } from "./instructor.validation.js";
import { validate } from "../../../shared/middlewares/validate.js";
const router = Router();

const instructorRepository = new PrismaInstructorRepository()
const instructorService = new InstructorService(instructorRepository)
const instructorController = new InstructorController(instructorService) 




router.post(
  "/",
  authenticate,
  authorize('ADMIN'),
  validate(createInstructor),
  instructorController.createInstructor
);

router.get(
  "/",
  authenticate,
  authorize('ADMIN', 'USER'),
  instructorController.getAllInstructors
);

router.get(
  "/:id",
  authenticate,
  authorize('ADMIN', 'USER'),
  instructorController.getInstructorById
);

router.put(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  validate(updateInstructorSchema),
  instructorController.updateInstructor
);

router.delete(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  instructorController.deleteInstructor
);

export default router;