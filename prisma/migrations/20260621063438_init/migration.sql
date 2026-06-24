/*
  Warnings:

  - You are about to drop the column `is_active_state` on the `alert_statuses` table. All the data in the column will be lost.
  - You are about to drop the column `notify_again_after_minutes` on the `alert_statuses` table. All the data in the column will be lost.
  - You are about to drop the column `acknowledged_at` on the `alerts` table. All the data in the column will be lost.
  - You are about to drop the column `acknowledged_by_id` on the `alerts` table. All the data in the column will be lost.
  - You are about to drop the column `dismiss_reason` on the `alerts` table. All the data in the column will be lost.
  - You are about to drop the column `incident_id` on the `alerts` table. All the data in the column will be lost.
  - You are about to drop the column `message` on the `alerts` table. All the data in the column will be lost.
  - You are about to drop the column `resolved_at` on the `alerts` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `alerts` table. All the data in the column will be lost.
  - You are about to drop the column `alert_threshold` on the `applications` table. All the data in the column will be lost.
  - You are about to drop the column `api_key` on the `applications` table. All the data in the column will be lost.
  - You are about to drop the column `contact_email` on the `applications` table. All the data in the column will be lost.
  - You are about to drop the column `environment` on the `applications` table. All the data in the column will be lost.
  - You are about to drop the column `is_monitored` on the `applications` table. All the data in the column will be lost.
  - You are about to drop the column `owner_team` on the `applications` table. All the data in the column will be lost.
  - You are about to drop the column `severityDefaultId` on the `event_types` table. All the data in the column will be lost.
  - You are about to drop the column `code` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `received_at` on the `events` table. All the data in the column will be lost.
  - The primary key for the `incident_events` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `incident_events` table. All the data in the column will be lost.
  - You are about to drop the column `is_trigger_event` on the `incident_events` table. All the data in the column will be lost.
  - You are about to drop the column `auto_escalate_after_minutes` on the `incident_priorities` table. All the data in the column will be lost.
  - You are about to drop the column `color` on the `incident_priorities` table. All the data in the column will be lost.
  - You are about to drop the column `requires_incident_commander` on the `incident_priorities` table. All the data in the column will be lost.
  - You are about to drop the column `requires_stakeholder_notification` on the `incident_priorities` table. All the data in the column will be lost.
  - You are about to drop the column `sla_resolution_minutes` on the `incident_priorities` table. All the data in the column will be lost.
  - You are about to drop the column `sla_response_minutes` on the `incident_priorities` table. All the data in the column will be lost.
  - You are about to drop the column `is_terminal` on the `incident_statuses` table. All the data in the column will be lost.
  - You are about to drop the column `notify_on_change` on the `incident_statuses` table. All the data in the column will be lost.
  - You are about to drop the column `department_id` on the `incidents` table. All the data in the column will be lost.
  - You are about to drop the column `sla_resolution_at` on the `incidents` table. All the data in the column will be lost.
  - You are about to drop the column `sla_response_at` on the `incidents` table. All the data in the column will be lost.
  - You are about to drop the column `status_id` on the `incidents` table. All the data in the column will be lost.
  - You are about to drop the column `tags` on the `incidents` table. All the data in the column will be lost.
  - You are about to drop the column `default_sla_minutes` on the `severity_levels` table. All the data in the column will be lost.
  - You are about to drop the column `escalation_after_minutes` on the `severity_levels` table. All the data in the column will be lost.
  - You are about to drop the column `department_id` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `is_on_call` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `last_login` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `slack_id` on the `users` table. All the data in the column will be lost.
  - You are about to drop the `departments` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `notification_channels` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `notification_statuses` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `notifications` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "alerts" DROP CONSTRAINT "alerts_acknowledged_by_id_fkey";

-- DropForeignKey
ALTER TABLE "alerts" DROP CONSTRAINT "alerts_incident_id_fkey";

-- DropForeignKey
ALTER TABLE "departments" DROP CONSTRAINT "departments_manager_id_fkey";

-- DropForeignKey
ALTER TABLE "event_types" DROP CONSTRAINT "event_types_severityDefaultId_fkey";

-- DropForeignKey
ALTER TABLE "incident_status_history" DROP CONSTRAINT "incident_status_history_previous_status_id_fkey";

-- DropForeignKey
ALTER TABLE "incidents" DROP CONSTRAINT "incidents_department_id_fkey";

-- DropForeignKey
ALTER TABLE "incidents" DROP CONSTRAINT "incidents_status_id_fkey";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "notifications_alert_id_fkey";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "notifications_channel_id_fkey";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "notifications_incident_id_fkey";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "notifications_status_id_fkey";

-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "notifications_user_id_fkey";

-- DropForeignKey
ALTER TABLE "users" DROP CONSTRAINT "users_department_id_fkey";

-- DropIndex
DROP INDEX "applications_api_key_key";

-- DropIndex
DROP INDEX "incident_events_incident_id_event_id_key";

-- DropIndex
DROP INDEX "incidents_assigned_to_id_status_id_idx";

-- DropIndex
DROP INDEX "incidents_priority_id_status_id_idx";

-- DropIndex
DROP INDEX "incidents_status_id_created_at_idx";

-- AlterTable
ALTER TABLE "alert_statuses" DROP COLUMN "is_active_state",
DROP COLUMN "notify_again_after_minutes";

-- AlterTable
ALTER TABLE "alerts" DROP COLUMN "acknowledged_at",
DROP COLUMN "acknowledged_by_id",
DROP COLUMN "dismiss_reason",
DROP COLUMN "incident_id",
DROP COLUMN "message",
DROP COLUMN "resolved_at",
DROP COLUMN "title";

-- AlterTable
ALTER TABLE "applications" DROP COLUMN "alert_threshold",
DROP COLUMN "api_key",
DROP COLUMN "contact_email",
DROP COLUMN "environment",
DROP COLUMN "is_monitored",
DROP COLUMN "owner_team";

-- AlterTable
ALTER TABLE "event_types" DROP COLUMN "severityDefaultId";

-- AlterTable
ALTER TABLE "events" DROP COLUMN "code",
DROP COLUMN "received_at";

-- AlterTable
ALTER TABLE "incident_events" DROP CONSTRAINT "incident_events_pkey",
DROP COLUMN "id",
DROP COLUMN "is_trigger_event",
ADD CONSTRAINT "incident_events_pkey" PRIMARY KEY ("incident_id", "event_id");

-- AlterTable
ALTER TABLE "incident_priorities" DROP COLUMN "auto_escalate_after_minutes",
DROP COLUMN "color",
DROP COLUMN "requires_incident_commander",
DROP COLUMN "requires_stakeholder_notification",
DROP COLUMN "sla_resolution_minutes",
DROP COLUMN "sla_response_minutes";

-- AlterTable
ALTER TABLE "incident_status_history" ALTER COLUMN "previous_status_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "incident_statuses" DROP COLUMN "is_terminal",
DROP COLUMN "notify_on_change";

-- AlterTable
ALTER TABLE "incidents" DROP COLUMN "department_id",
DROP COLUMN "sla_resolution_at",
DROP COLUMN "sla_response_at",
DROP COLUMN "status_id",
DROP COLUMN "tags";

-- AlterTable
ALTER TABLE "severity_levels" DROP COLUMN "default_sla_minutes",
DROP COLUMN "escalation_after_minutes";

-- AlterTable
ALTER TABLE "users" DROP COLUMN "department_id",
DROP COLUMN "is_on_call",
DROP COLUMN "last_login",
DROP COLUMN "phone",
DROP COLUMN "slack_id";

-- DropTable
DROP TABLE "departments";

-- DropTable
DROP TABLE "notification_channels";

-- DropTable
DROP TABLE "notification_statuses";

-- DropTable
DROP TABLE "notifications";

-- CreateIndex
CREATE INDEX "incidents_assigned_to_id_idx" ON "incidents"("assigned_to_id");

-- CreateIndex
CREATE INDEX "incidents_priority_id_idx" ON "incidents"("priority_id");

-- AddForeignKey
ALTER TABLE "incident_status_history" ADD CONSTRAINT "incident_status_history_previous_status_id_fkey" FOREIGN KEY ("previous_status_id") REFERENCES "incident_statuses"("id") ON DELETE SET NULL ON UPDATE CASCADE;
