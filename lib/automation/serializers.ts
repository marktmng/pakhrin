import type { AutomationAnalysisLead } from "@prisma/client";

import type {
  AdminAutomationLead,
  PublicAutomationAnalysis,
} from "./types";
import { parseRecommendationList } from "./validation";

export function toPublicAnalysis(
  lead: AutomationAnalysisLead
): PublicAutomationAnalysis {
  return {
    id: lead.id,
    websiteUrl: lead.websiteUrl,
    businessType: lead.businessType,
    analysisStatus: lead.analysisStatus,
    recommendations: parseRecommendationList(lead.recommendations),
    errorMessage: lead.errorMessage,
    createdAt: lead.createdAt.toISOString(),
    updatedAt: lead.updatedAt.toISOString(),
  };
}

export function toAdminLead(
  lead: AutomationAnalysisLead
): AdminAutomationLead {
  return {
    ...toPublicAnalysis(lead),
    email: lead.email,
    marketingConsent: lead.marketingConsent,
  };
}
