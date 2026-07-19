/*
  Warnings:

  - You are about to drop the column `stederr` on the `Submission` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Submission" DROP COLUMN "stederr",
ADD COLUMN     "stderr" TEXT;
