
import mongoose, { Schema, Document } from "mongoose";

export interface AssignmentDocument extends Document {
  title: string;
  description: string;
  courseId: number;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const assignmentSchema = new Schema<AssignmentDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    courseId: {
      type: Number,
      required: true,
      index: true,
    },
    dueDate: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const AssignmentModel = mongoose.model<AssignmentDocument>(
  "Assignment",
  assignmentSchema
);
