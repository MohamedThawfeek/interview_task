/*
  Warnings:

  - Added the required column `totalAmount` to the `ProductionOrder` table without a default value. This is not possible if the table is not empty.
  - Added the required column `unitPrice` to the `ProductionOrder` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ProductionOrder" ADD COLUMN     "totalAmount" DECIMAL(14,2) NOT NULL,
ADD COLUMN     "unitPrice" DECIMAL(12,2) NOT NULL;
