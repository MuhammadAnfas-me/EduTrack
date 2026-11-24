
import { Router } from "express";

import { SubmissionService } from "../application/submission.service.js";

import { MongoSubmissionRepository } from "../infrastructure/submission.repository.impl.js";

import { MongoSubmissionReferenceRepository } from "../infrastructure/submission-reference.repository.impl.js";

import { SubmissionController } from "./submission.controller.js";

import { validate } from "../../../shared/middlewares/validate.js";

import {
    createSubmissionSchema,
    updateSubmissionSchema,
} from "./submission.validation.js";

const router = Router();

// Repositories
const submissionRepository = new MongoSubmissionRepository();

const referenceRepository =
    new MongoSubmissionReferenceRepository();

// Service
const submissionService = new SubmissionService(
    submissionRepository,
    referenceRepository
);

// Controller
const submissionController = new SubmissionController(
    submissionService
);

// Routes
router.post(
    "/",
    validate(createSubmissionSchema),
    submissionController.createSubmission
);

router.get(
    "/",
    submissionController.getAllSubmissions
);

router.get(
    "/:id",
    submissionController.getSubmissionById
);

router.put(
    "/:id",
    validate(updateSubmissionSchema),
    submissionController.updateSubmission
);

router.delete(
    "/:id",
    submissionController.deleteSubmission
);

export default router;
