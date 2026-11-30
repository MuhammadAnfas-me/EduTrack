import { Router } from "express";
import { authenticate } from "../../../shared/middlewares/auth.middleware.js";
import { authorize } from "../../../shared/middlewares/role.middlware.js";
import { validate } from "../../../shared/middlewares/validate.js";
import { createAssignmentSchema, updateAssignmentSchema } from "./assignment.validation.js";
import { AssignmentController } from "./assignment.controller.js";
import { AssignmentService } from "../application/assignment.service.js";
import { MongoAssignmentRepository } from "../infrastructure/assignment.repository.impl.js";
import { PrismaAssignmentReferenceRepository } from "../infrastructure/assignment-reference.repository.impl.js";

const router = Router();

const assignmentRepository = new MongoAssignmentRepository();
const referenceRepository = new PrismaAssignmentReferenceRepository();
const assignmentService = new AssignmentService(assignmentRepository, referenceRepository);
const assignmentController = new AssignmentController(assignmentService);

// CREATE (ADMIN only)
router.post(
  "/",
  authenticate,
  authorize('ADMIN'),
  validate(createAssignmentSchema),
  assignmentController.createAssignment
);

// READ ALL (ADMIN & USER)
router.get(
  "/",
  authenticate,
  authorize('ADMIN', 'USER'),
  assignmentController.getAllAssignments
);

// READ ONE (ADMIN & USER)
router.get(
  "/:id",
  authenticate,
  authorize('ADMIN', 'USER'),
  assignmentController.getAssignmentById
);

// UPDATE (ADMIN only)
router.put(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  validate(updateAssignmentSchema),
  assignmentController.updateAssignment
);

// DELETE (ADMIN only)
router.delete(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  assignmentController.deleteAssignment
);

export default router;
