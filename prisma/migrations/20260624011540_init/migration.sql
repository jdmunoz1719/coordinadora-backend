/*
  Warnings:

  - Made the column `source_event_id` on table `alerts` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `occurred_at` to the `events` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "alerts" DROP CONSTRAINT "alerts_source_event_id_fkey";

-- AlterTable
ALTER TABLE "alerts" ALTER COLUMN "source_event_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "events" ADD COLUMN     "occurred_at" TIMESTAMP(3) NOT NULL;

-- AddForeignKey
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_source_event_id_fkey" FOREIGN KEY ("source_event_id") REFERENCES "events"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
