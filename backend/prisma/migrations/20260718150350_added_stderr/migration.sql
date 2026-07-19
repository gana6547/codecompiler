-- AlterTable
ALTER TABLE "Submission" ADD COLUMN     "stederr" TEXT,
ALTER COLUMN "status" SET DEFAULT 'Processing';
