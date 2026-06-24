/*
  Warnings:

  - You are about to drop the column `indexed_at` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `metadata` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `mongo_object_id` on the `events` table. All the data in the column will be lost.
  - Added the required column `code` to the `events` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "events" DROP COLUMN "indexed_at",
DROP COLUMN "metadata",
DROP COLUMN "mongo_object_id",
ADD COLUMN     "code" VARCHAR(100) NOT NULL;
