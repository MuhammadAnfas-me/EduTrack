
import { Router } from "express";

import { AssignmentService } from "../application/assignment.service.js";
import { MongoAssignmentRepository } from "../infrastructure/assignment.repository.impl.js";
import { PrismaAssignmentReferenceRepository } from "../infrastructure/assignment-reference.repository.impl.js";
import { AssignmentController } from "./assignment.controller.js";

import { validate } from "../../../shared/middlewares/validate.js";
import {
  createAssignmentSchema,
  updateAssignmentSchema,
} from "./assignment.validation.js";

const router = Router();

// Repositories
const assignmentRepository = new MongoAssignmentRepository();
const referenceRepository = new PrismaAssignmentReferenceRepository();

// Service
const assignmentService = new AssignmentService(
  assignmentRepository,
  referenceRepository
);

// Controller
const assignmentController = new AssignmentController(assignmentService);

// Routes
router.post(
  "/",
  validate(createAssignmentSchema),
  assignmentController.createAssignment
);

router.get("/", assignmentController.getAllAssignments);

router.get("/:id", assignmentController.getAssignmentById);

router.put(
  "/:id",
  validate(updateAssignmentSchema),
  assignmentController.updateAssignment
);

router.delete("/:id", assignmentController.deleteAssignment);

export default router;
