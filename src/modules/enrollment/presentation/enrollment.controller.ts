
import { Request, Response, NextFunction } from "express";
import { EnrollmentService } from "../application/enrollment.service.js";

export class EnrollmentController {
  constructor(
    private readonly enrollmentService: EnrollmentService
  ) {}

  createEnrollment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const enrollment = await this.enrollmentService.createEnrollment(req.body);

      res.status(201).json({
        success: true,
        message: "Enrollment created successfully",
        data: enrollment,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllEnrollments = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const enrollments = await this.enrollmentService.getAllEnrollments();

      res.status(200).json({
        success: true,
        data: enrollments,
      });
    } catch (error) {
      next(error);
    }
  };

  getEnrollmentById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const enrollment = await this.enrollmentService.getEnrollmentById(
        Number(req.params.id)
      );

      res.status(200).json({
        success: true,
        data: enrollment,
      });
    } catch (error) {
      next(error);
    }
  };

  updateEnrollment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const enrollment = await this.enrollmentService.updateEnrollment(
        Number(req.params.id),
        req.body
      );

      res.status(200).json({
        success: true,
        message: "Enrollment updated successfully",
        data: enrollment,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteEnrollment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const enrollment = await this.enrollmentService.deleteEnrollment(
        Number(req.params.id)
      );

      res.status(200).json({
        success: true,
        message: "Enrollment deleted successfully",
        data: enrollment,
      });
    } catch (error) {
      next(error);
    }
  };
}
