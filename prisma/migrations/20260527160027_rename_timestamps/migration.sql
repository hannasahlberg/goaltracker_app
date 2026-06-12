/*
  Warnings:

  - You are about to drop the column `created_at` on the `goals` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `goals` table. All the data in the column will be lost.
  - You are about to drop the column `created_at` on the `milestones` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `goals` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "goals" DROP COLUMN "created_at",
DROP COLUMN "updated_at",
ADD COLUMN     "createdAt" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "milestones" DROP COLUMN "created_at",
ADD COLUMN     "createdAt" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP;
