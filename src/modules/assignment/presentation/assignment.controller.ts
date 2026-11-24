
import { Request, Response, NextFunction } from "express";
import { AssignmentService } from "../application/assignment.service.js";

export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  createAssignment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const assignment = await this.assignmentService.createAssignment(req.body);

      res.status(201).json({
        success: true,
        message: "Assignment created successfully",
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllAssignments = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const assignments = await this.assignmentService.getAllAssignments();

      res.status(200).json({
        success: true,
        data: assignments,
      });
    } catch (error) {
      next(error);
    }
  };

  getAssignmentById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const assignment = await this.assignmentService.getAssignmentById(
        req.params.id as string
      );

      res.status(200).json({
        success: true,
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  };

  updateAssignment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const assignment = await this.assignmentService.updateAssignment(
        req.params.id as string,
        req.body
      );

      res.status(200).json({
        success: true,
        message: "Assignment updated successfully",
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteAssignment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const assignment = await this.assignmentService.deleteAssignment(
        req.params.id as string
      );

      res.status(200).json({
        success: true,
        message: "Assignment deleted successfully",
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  };
}
