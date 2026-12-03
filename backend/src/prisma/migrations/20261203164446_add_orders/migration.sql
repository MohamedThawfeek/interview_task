/*
  Warnings:

  - You are about to drop the column `create` on the `role` table. All the data in the column will be lost.
  - You are about to drop the column `delete` on the `role` table. All the data in the column will be lost.
  - You are about to drop the column `edit` on the `role` table. All the data in the column will be lost.
  - You are about to drop the column `view` on the `role` table. All the data in the column will be lost.
  - Added the required column `create_action` to the `role` table without a default value. This is not possible if the table is not empty.
  - Added the required column `delete_action` to the `role` table without a default value. This is not possible if the table is not empty.
  - Added the required column `edit_action` to the `role` table without a default value. This is not possible if the table is not empty.
  - Added the required column `view_action` to the `role` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "role" DROP COLUMN "create",
DROP COLUMN "delete",
DROP COLUMN "edit",
DROP COLUMN "view",
ADD COLUMN     "create_action" BOOLEAN NOT NULL,
ADD COLUMN     "delete_action" BOOLEAN NOT NULL,
ADD COLUMN     "edit_action" BOOLEAN NOT NULL,
ADD COLUMN     "view_action" BOOLEAN NOT NULL;
