import { get, post } from "./client";
import type {
  PipelineRun,
  Requirement,
  CreateRunRequest,
  ApprovalRequest,
} from "@/types/api";

export function getRuns(): Promise<PipelineRun[]> {
  return get<PipelineRun[]>("/runs");
}

export function getRun(id: string): Promise<PipelineRun> {
  return get<PipelineRun>(`/runs/${id}`);
}

export function createRun(req: CreateRunRequest): Promise<PipelineRun> {
  return post<PipelineRun>("/runs", req);
}

export function getRequirements(runId: string): Promise<Requirement[]> {
  return get<Requirement[]>(`/runs/${runId}/requirements`);
}

export function approveRun(
  runId: string,
  req: ApprovalRequest,
): Promise<void> {
  return post<void>(`/runs/${runId}/approve`, req);
}

export function rejectRun(runId: string, req: ApprovalRequest): Promise<void> {
  return post<void>(`/runs/${runId}/reject`, req);
}
