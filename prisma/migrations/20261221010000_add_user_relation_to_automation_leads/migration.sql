-- AlterTable
ALTER TABLE "AutomationAnalysisLead"
ADD COLUMN "userId" TEXT;

-- CreateIndex
CREATE INDEX "AutomationAnalysisLead_userId_idx" ON "AutomationAnalysisLead"("userId");

-- AddForeignKey
ALTER TABLE "AutomationAnalysisLead"
ADD CONSTRAINT "AutomationAnalysisLead_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
