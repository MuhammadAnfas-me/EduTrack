/*
  Warnings:

  - You are about to drop the column `InstructorId` on the `Course` table. All the data in the column will be lost.
  - Added the required column `instructorId` to the `Course` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Course" DROP CONSTRAINT "Course_InstructorId_fkey";

-- DropIndex
DROP INDEX "Course_InstructorId_idx";

-- AlterTable
ALTER TABLE "Course" DROP COLUMN "InstructorId",
ADD COLUMN     "instructorId" INTEGER NOT NULL;

-- CreateIndex
CREATE INDEX "Course_instructorId_idx" ON "Course"("instructorId");

-- AddForeignKey
ALTER TABLE "Course" ADD CONSTRAINT "Course_instructorId_fkey" FOREIGN KEY ("instructorId") REFERENCES "Instructor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
