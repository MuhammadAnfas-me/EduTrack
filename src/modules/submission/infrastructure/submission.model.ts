
import mongoose, { Schema, Document } from "mongoose";

export interface SubmissionDocument extends Document {
  studentId: number;
  assignmentId: string;
  content: string;
  submittedAt: Date;
  status: "SUBMITTED" | "REVIEWED" | "LATE";
  createdAt: Date;
  updatedAt: Date;
}

const submissionSchema = new Schema<SubmissionDocument>(
  {
    studentId: {
      type: Number,
      required: true,
      index: true,
    },
    assignmentId: {
      type: String,
      required: true,
      index: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["SUBMITTED", "REVIEWED", "LATE"],
      default: "SUBMITTED",
    },
  },
  {
    timestamps: true,
  }
);

// A student can submit only once for each assignment.
submissionSchema.index(
  { studentId: 1, assignmentId: 1 },
  { unique: true }
);

export const SubmissionModel = mongoose.model<SubmissionDocument>(
  "Submission",
  submissionSchema
);
