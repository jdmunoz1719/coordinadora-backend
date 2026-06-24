/*
  Warnings:

  - You are about to drop the column `created_by_id` on the `incidents` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "incident_status_history" DROP CONSTRAINT "incident_status_history_changed_by_id_fkey";

-- DropForeignKey
ALTER TABLE "incidents" DROP CONSTRAINT "incidents_created_by_id_fkey";

-- AlterTable
ALTER TABLE "incident_status_history" ALTER COLUMN "changed_by_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "incidents" DROP COLUMN "created_by_id";

-- AddForeignKey
ALTER TABLE "incident_status_history" ADD CONSTRAINT "incident_status_history_changed_by_id_fkey" FOREIGN KEY ("changed_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
