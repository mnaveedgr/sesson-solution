export type PageRoute = "home" | "about" | "services" | "contact";

export type ServicePracticeId = "military-training" | "section-508" | "professional-seminars";

export interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
}

export interface ServiceOffering {
  title: string;
  description: string;
  deliverable: string;
}

export interface ServicePractice {
  id: ServicePracticeId;
  indexNumber: string;
  title: string;
  summary: string;
  audience: string;
  imageUrl?: string;
  imageAlt?: string;
  offerings: ServiceOffering[];
  outcomes: string[];
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface LeadershipValue {
  index: string;
  title: string;
  description: string;
}

export interface EnquiryFormData {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  agencyType: string;
  serviceArea: string;
  message: string;
  recipientEmail: string;
}

export interface EnquiryConfirmation {
  referenceId: string;
  submittedAt: string;
  targetInbox: string;
  summary: {
    fullName: string;
    organization: string;
    serviceArea: string;
    email: string;
  };
}
