/*
  Warnings:

  - You are about to drop the column `uodatedAt` on the `Milestone` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Milestone" DROP COLUMN "uodatedAt",
ADD COLUMN     "updatedAt" TIMESTAMP(3);
