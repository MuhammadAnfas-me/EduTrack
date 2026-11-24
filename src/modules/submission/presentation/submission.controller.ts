
import { Request, Response, NextFunction } from "express";

import { SubmissionService } from "../application/submission.service.js";

export class SubmissionController {
  constructor(
    private readonly submissionService: SubmissionService
  ) {}

  createSubmission = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const submission = await this.submissionService.createSubmission(
        req.body
      );

      res.status(201).json({
        success: true,
        message: "Submission created successfully",
        data: submission,
      });
    } catch (error) {
      next(error);
    }
  };

  getAllSubmissions = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const submissions =
        await this.submissionService.getAllSubmissions();

      res.status(200).json({
        success: true,
        data: submissions,
      });
    } catch (error) {
      next(error);
    }
  };

  getSubmissionById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const submission =
        await this.submissionService.getSubmissionById(
          req.params.id as string
        );

      res.status(200).json({
        success: true,
        data: submission,
      });
    } catch (error) {
      next(error);
    }
  };

  updateSubmission = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const submission =
        await this.submissionService.updateSubmission(
          req.params.id as string,
          req.body
        );

      res.status(200).json({
        success: true,
        message: "Submission updated successfully",
        data: submission,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteSubmission = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const submission =
        await this.submissionService.deleteSubmission(
          req.params.id as string
        );

      res.status(200).json({
        success: true,
        message: "Submission deleted successfully",
        data: submission,
      });
    } catch (error) {
      next(error);
    }
  };
}
