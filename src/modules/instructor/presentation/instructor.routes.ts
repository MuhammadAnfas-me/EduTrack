import { Router } from "express";

import { PrismaInstructorRepository } from "../infrastructure/instructor.repository.impl.js";
import { InstructorService } from "../application/instructor.service.js";
import { InstructorController } from "./instructor.controller.js";

import { createInstructor, updateInstructorSchema } from "./instructor.validation.js";
import { validate } from "../../../shared/middlewares/validate.js";
const router = Router();

const instructorRepository = new PrismaInstructorRepository()
const instructorService = new InstructorService(instructorRepository)
const instructorController = new InstructorController(instructorService) 




router.post(
  "/",
  validate(createInstructor),
  instructorController.createInstructor
);

router.get("/", instructorController.getAllInstructors);

router.get("/:id", instructorController.getInstructorById);

router.put(
  "/:id",
  validate(updateInstructorSchema),
  instructorController.updateInstructor
);

router.delete("/:id", instructorController.deleteInstructor);

export default router;