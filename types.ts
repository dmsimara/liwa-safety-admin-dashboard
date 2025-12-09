import React from 'react';

export enum ReportStatus {
  PENDING = 'Pending',
  UNDER_REVIEW = 'Under Review',
  VERIFIED = 'Verified',
  DISMISSED = 'Dismissed',
}

export enum IncidentType {
  EMERGENCY = 'Emergency',
  THEFT = 'Theft',
  ACCIDENT = 'Accident',
  INFRASTRUCTURE = 'Infrastructure',
  SUSPICIOUS = 'Suspicious Activity',
}

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Report {
  id: string;
  type: IncidentType;
  locationName: string; // Approximate location
  coordinates: { lat: number; lng: number };
  timestamp: string;
  description: string;
  confidenceScore: number; // 0-100
  status: ReportStatus;
  imageUrl?: string;
  aiFlags?: string[];
  isFlagged?: boolean;
  flagReason?: string;
  riskLevel?: RiskLevel;
  reporterId: string; // Pseudonymous
  verifiedBy?: string; // Officer Name
  verifiedAt?: string; // Timestamp
}

export interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: React.ReactNode;
}

export type ViewState = 'dashboard' | 'live-reports' | 'flagged' | 'verified' | 'map' | 'logs' | 'settings';

export type AuditActionType = 'VERIFY' | 'DISMISS' | 'FLAG_APPROVE' | 'FLAG_REJECT' | 'LOGIN' | 'SYSTEM';

export interface AuditLog {
  id: string;
  timestamp: string; // ISO string or formatted time
  action: AuditActionType;
  user: string; // "Officer Name" or "System"
  targetId?: string; // Report ID
  details: string;
}

export interface AppNotification {
  id: string;
  type: 'INCIDENT' | 'FLAGGED' | 'VERIFIED' | 'SYSTEM' | 'ACTION';
  message: string;
  time: string;
  read: boolean;
}

export interface Moderator {
  id: string;
  name: string;
  role: 'Viewer' | 'Reviewer' | 'Chief';
  email: string;
  status: 'Active' | 'Inactive';
  lastActive: string;
}
