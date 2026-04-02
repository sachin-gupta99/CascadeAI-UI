import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRun, approveRun, rejectRun } from "@/api/pipeline";
import type { CreateRunRequest, ApprovalRequest } from "@/types/api";

export function useCreateRun() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateRunRequest) => createRun(req),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["runs"] });
    },
  });
}

export function useApproveRun(runId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (req: ApprovalRequest) => approveRun(runId, req),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["runs"] });
      queryClient.invalidateQueries({ queryKey: ["run", runId] });
    },
  });
}

export function useRejectRun(runId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (req: ApprovalRequest) => rejectRun(runId, req),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["runs"] });
      queryClient.invalidateQueries({ queryKey: ["run", runId] });
    },
  });
}
