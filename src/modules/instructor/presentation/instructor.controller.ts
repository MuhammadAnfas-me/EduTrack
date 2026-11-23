
import { Request, Response, NextFunction } from "express";
import { InstructorService } from "../application/instructor.service.js";

export class InstructorController {
  constructor(
    private readonly instructorService: InstructorService
  ) {}

  createInstructor = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const instructor = await this.instructorService.createInstructor(req.body);

      res.status(201).json({
        success: true,
        message: "Instructor created successfully",
        data: instructor,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllInstructors = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const instructors = await this.instructorService.getAllInstructors();

      res.status(200).json({
        success: true,
        data: instructors,
      });
    } catch (error) {
      next(error);
    }
  };

  getInstructorById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const instructor = await this.instructorService.getInstructorById(
        Number(req.params.id)
      );

      res.status(200).json({
        success: true,
        data: instructor,
      });
    } catch (error) {
      next(error);
    }
  };

  updateInstructor = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const instructor = await this.instructorService.updateInstructor(
        Number(req.params.id),
        req.body
      );

      res.status(200).json({
        success: true,
        message: "Instructor updated successfully",
        data: instructor,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteInstructor = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const instructor = await this.instructorService.deleteInstructor(
        Number(req.params.id)
      );

      res.status(200).json({
        success: true,
        message: "Instructor deleted successfully",
        data: instructor,
      });
    } catch (error) {
      next(error);
    }
  };
}
