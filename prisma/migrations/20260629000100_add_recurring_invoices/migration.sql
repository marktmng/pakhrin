-- CreateEnum
CREATE TYPE "BillingType" AS ENUM ('ONE_TIME', 'RECURRING');

-- CreateEnum
CREATE TYPE "BillingInterval" AS ENUM ('MONTHLY', 'QUARTERLY', 'YEARLY');

-- AlterEnum
ALTER TYPE "PaymentType" ADD VALUE 'RECURRING';

-- AlterTable
ALTER TABLE "Invoice"
ADD COLUMN "billingType" "BillingType" NOT NULL DEFAULT 'ONE_TIME',
ADD COLUMN "billingInterval" "BillingInterval",
ADD COLUMN "nextBillingDate" TIMESTAMP(3),
ADD COLUMN "isRecurringActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN "stripeSubscriptionId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Invoice_stripeSubscriptionId_key" ON "Invoice"("stripeSubscriptionId");
