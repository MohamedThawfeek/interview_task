-- CreateEnum
CREATE TYPE "Units" AS ENUM ('PCS', 'KG', 'G', 'TON', 'LITER', 'ML', 'METER', 'CM', 'MM', 'SQM', 'CBM', 'SET', 'PAIR', 'BOX', 'CARTON', 'ROLL', 'BUNDLE', 'SHEET', 'DOZEN', 'BOTTLE');

-- AlterTable
ALTER TABLE "ProductionOrder" ADD COLUMN     "unit" "Units" NOT NULL DEFAULT 'PCS';
