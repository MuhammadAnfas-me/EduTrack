import { Router } from "express";

import { PrismaCourseReferenceRepository } from "../infrastructure/course.repository.impl.js";
import { authenticate } from "../../../shared/middlewares/auth.middleware.js";
import { authorize } from "../../../shared/middlewares/role.middlware.js";
import { PrismaCourseRepository } from "../infrastructure/course.repository.impl.js";
import { CourseService } from "../application/course.service.js";
import { CourseController } from "./course.controller.js";

import { validate } from "../../../shared/middlewares/validate.js";
import {
    createCourseSchema,
    updateCourseSchema
} from "./course.validation.js"


const router = Router()
const courseRepository = new PrismaCourseRepository()
const courseReferenceRepository = new PrismaCourseReferenceRepository()


const courseService = new CourseService(courseRepository, courseReferenceRepository)
const courseController = new CourseController(courseService)


router.post(
  "/",
  authenticate,
  authorize('ADMIN'),
  validate(createCourseSchema),
  courseController.createCourse
);

router.get(
  "/",
  authenticate,
  authorize('ADMIN','USER'),
  courseController.getAllCourses
);

router.get(
  "/:id",
  authenticate,
  authorize('ADMIN','USER'),
  courseController.getCourseById
);

router.put(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  validate(updateCourseSchema),
  courseController.updateCourse
);

router.delete(
  "/:id",
  authenticate,
  authorize('ADMIN'),
  courseController.deleteCourse
);

export default router;