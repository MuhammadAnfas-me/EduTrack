import { Request, Response, NextFunction } from "express";
import { CourseService } from "../application/course.service.js";

export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  createCourse = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const course = await this.courseService.createCourse(req.body);

      res.status(201).json({
        success: true,
        message: "Course created successfully",
        data: course,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllCourses = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const courses = await this.courseService.getAllCourses();

      res.status(200).json({
        success: true,
        data: courses,
      });
    } catch (error) {
      next(error);
    }
  };

  getCourseById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const course = await this.courseService.getCourseById(
        Number(req.params.id)
      );

      res.status(200).json({
        success: true,
        data: course,
      });
    } catch (error) {
      next(error);
    }
  };

  updateCourse = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const course = await this.courseService.updateCourse(
        Number(req.params.id),
        req.body
      );

      res.status(200).json({
        success: true,
        message: "Course updated successfully",
        data: course,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteCourse = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const course = await this.courseService.deleteCourse(
        Number(req.params.id)
      );

      res.status(200).json({
        success: true,
        message: "Course deleted successfully",
        data: course,
      });
    } catch (error) {
      next(error);
    }
  };
}