export type ThreatStatus = 'BLOCKED' | 'INVESTIGATING';

export interface ThreatEntity {
  id: string;
  account: string;
  bank: string;
  ifsc: string;
  phone?: string;
  source: string;
  category: string;
  date: string;
  status: ThreatStatus;
}

export interface VerifiedVendor {
  account: string;
  name: string;
  bank: string;
  ifsc: string;
  auditTrails: number;
}

export interface ContactThread {
  id: string;
  name: string;
  channel: string;
  preview: string;
  type: 'verified' | 'impersonation' | 'govt-scam' | 'unverified-domain';
}

export interface ReconLogEntry {
  id: string;
  senderId: string;
  decoyChannel: string;
  timestamp: string;
  ip: string;
  pushed: boolean;
}

export interface ToastMessage {
  id: string;
  text: string;
  variant: 'success' | 'error' | 'info' | 'violet';
}

export interface GatekeeperSettings {
  thresholdAmount: number;
  approverDevice: string;
}

export interface TelemetryState {
  pillar1: boolean;
  pillar2: boolean;
  pillar3: boolean;
  pillar4: boolean;
}

export type ViewKey =
  | 'overview'
  | 'pillar1'
  | 'pillar2'
  | 'pillar3'
  | 'pillar4'
  | 'pillar5'
  | 'pillar6'
  | 'disclaimer';
