export type LeadSource = 'Instagram' | 'YouTube' | 'Skool' | 'Referral' | 'Other';
export type LeadStatus = 'Booked' | 'No show' | 'Customer' | "Can't buy right now";

export interface Qualification {
  q1Income: string;
  q2Outcome: string;
  q3Roadblock: string;
  hasBudget: boolean;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: LeadSource;
  status: LeadStatus;
  dateBooked: string;
  createdAt: string;
  qualification: Qualification;
  aiSummary: string;
  aiSummaryHistory: { timestamp: string; body: string }[];
  communication: {
    channel: 'Email' | 'SMS' | 'Call';
    subject: string;
    preview: string;
    timestamp: string;
    sentiment: 'positive' | 'neutral' | 'negative';
  }[];
  aiScore: number;
  conversionProbability: number;
  noShowRisk: number;
  location?: string;
  revenuePotential: number;
}

export interface WorkflowNode {
  id: string;
  label: string;
  type: 'trigger' | 'action' | 'ai' | 'integration';
  status: 'active' | 'paused' | 'error';
  description: string;
}
