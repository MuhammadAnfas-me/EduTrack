import { Router } from "express";
import { authenticate } from "../../../shared/middlewares/auth.middleware.js";
import { authorize } from "../../../shared/middlewares/role.middlware.js";
import { validate } from "../../../shared/middlewares/validate.js";
import { createSubmissionSchema, updateSubmissionSchema } from "./submission.validation.js";
import { SubmissionController } from "./submission.controller.js";
import { SubmissionService } from "../application/submission.service.js";
import { MongoSubmissionRepository } from "../infrastructure/submission.repository.impl.js";
import { MongoSubmissionReferenceRepository } from "../infrastructure/submission-reference.repository.impl.js";

const router = Router();

const submissionRepository = new MongoSubmissionRepository();
const referenceRepository = new MongoSubmissionReferenceRepository();
const submissionService = new SubmissionService(submissionRepository, referenceRepository);
const submissionController = new SubmissionController(submissionService);

// CREATE (ADMIN only)
router.post(
  "/",
  authenticate,
  authorize('ADMIN'),
  validate(createSubmissionSchema),
  submissionController.createSubmission
);

// READ ALL (ADMIN & USER)
router.get(
  "/",
  authenticate,
  authorize('ADMIN', 'USER'),
  submissionController.getAllSubmissions
);

// READ ONE (ADMIN & USER)
router.get(
  "/:id",
  authenticate,
  authorize('ADMIN', 'USER'),
  submissionController.getSubmissionById
);

// UPDATE (ADMIN only)
router.put(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  validate(updateSubmissionSchema),
  submissionController.updateSubmission
);

// DELETE (ADMIN only)
router.delete(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  submissionController.deleteSubmission
);

export default router;
