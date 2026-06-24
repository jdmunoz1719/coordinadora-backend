/*
  Warnings:

  - You are about to drop the column `priority_id` on the `incidents` table. All the data in the column will be lost.
  - You are about to drop the column `resolved_at` on the `incidents` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `incidents` table. All the data in the column will be lost.
  - You are about to drop the column `level` on the `severity_levels` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "incidents" DROP CONSTRAINT "incidents_priority_id_fkey";

-- DropIndex
DROP INDEX "incidents_priority_id_idx";

-- DropIndex
DROP INDEX "severity_levels_level_key";

-- AlterTable
ALTER TABLE "incidents" DROP COLUMN "priority_id",
DROP COLUMN "resolved_at",
DROP COLUMN "updated_at";

-- AlterTable
ALTER TABLE "severity_levels" DROP COLUMN "level";
