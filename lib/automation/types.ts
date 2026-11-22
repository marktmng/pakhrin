export type AutomationAnalysisStatusValue =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED";

export type ImplementationComplexity = "Low" | "Medium" | "High";

export interface AutomationRecommendation {
  title: string;
  description: string;
  businessProblem: string;
  workflowOperation: string;
  expectedBenefits: string;
  complexity: ImplementationComplexity;
}

export interface PublicAutomationAnalysis {
  id: string;
  websiteUrl: string;
  businessType: string | null;
  analysisStatus: AutomationAnalysisStatusValue;
  recommendations: AutomationRecommendation[] | null;
  errorMessage: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminAutomationLead extends PublicAutomationAnalysis {
  email: string;
  marketingConsent: boolean;
}

export interface AutomationSubmissionInput {
  websiteUrl: string;
  email: string;
  marketingConsent?: boolean;
}

export interface N8nAnalysisRequestPayload {
  leadId: string;
  websiteUrl: string;
  email: string;
  callbackUrl: string;
  requestedAt: string;
}

export interface N8nAnalysisResponsePayload {
  leadId?: string;
  status?: "COMPLETED" | "FAILED" | "PROCESSING";
  businessType: string;
  recommendations: AutomationRecommendation[];
  errorMessage?: string;
}

export interface AutomationLeadsSummary {
  total: number;
  pending: number;
  processing: number;
  completed: number;
  failed: number;
}
