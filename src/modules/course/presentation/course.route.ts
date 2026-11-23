import { Router } from "express";

import { PrismaCourseReferenceRepository } from "../infrastructure/course.repository.impl.js";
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


router.post("/", validate(createCourseSchema), courseController.createCourse);

router.get("/", courseController.getAllCourses);

router.get("/:id", courseController.getCourseById);

router.put("/:id", validate(updateCourseSchema), courseController.updateCourse);

router.delete("/:id", courseController.deleteCourse);

export default router;