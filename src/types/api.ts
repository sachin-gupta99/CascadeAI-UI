export type RunStatus =
  | "PENDING"
  | "TRANSCRIBING"
  | "ANALYZING"
  | "AWAITING_APPROVAL"
  | "CODING"
  | "SUPERVISING"
  | "COMPLETE"
  | "FAILED";

export type Priority = "LOW" | "MEDIUM" | "HIGH";

export interface PipelineRun {
  id: string;
  status: RunStatus;
  transcriptFileId: string;
  transcriptFileName: string;
  meetingDate: string | null;
  errorMessage: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Requirement {
  id: string;
  run?: PipelineRun;
  title: string;
  description: string;
  priority: Priority;
  affectedFiles: string[];
  acceptanceCriteria: string[];
  rawSpec: string;
  createdAt: string;
}

export interface CreateRunRequest {
  transcriptFileId: string;
  transcriptFileName: string;
}

export interface ApprovalRequest {
  reviewerEmail: string;
  notes?: string;
}
