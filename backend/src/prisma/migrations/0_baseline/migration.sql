-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "public"."EmailStatus" AS ENUM ('Pending', 'Delivered', 'Bounced', 'Complained', 'Success', 'Failed');

-- CreateEnum
CREATE TYPE "public"."OrderStatus" AS ENUM ('PENDING', 'PROCESSING', 'PICKUP', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'ACCEPETED');

-- CreateEnum
CREATE TYPE "public"."PayType" AS ENUM ('CASH_ON_DELIVERY', 'CARD');

-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('ADMIN', 'USER', 'EMPLOYEE', 'RIDER');
