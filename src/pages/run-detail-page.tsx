import { Link, useParams } from "react-router-dom";
import { useRun } from "@/hooks/use-runs";
import { useRequirements } from "@/hooks/use-requirements";
import { StatusBadge } from "@/components/pipeline/status-badge";
import { PipelineStepper } from "@/components/pipeline/pipeline-stepper";
import { RequirementsList } from "@/components/pipeline/requirements-list";
import { ApprovalActions } from "@/components/pipeline/approval-actions";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";

export default function RunDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: run, isLoading, error } = useRun(id!);
  const { data: requirements } = useRequirements(
    id!,
    run?.status ?? "PENDING",
  );

  if (isLoading) return <LoadingSkeleton count={1} />;
  if (error) return <ErrorState message={error.message} />;
  if (!run) return <ErrorState message="Run not found" />;

  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        &larr; Back to Dashboard
      </Link>

      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold">
            {run.transcriptFileName}
          </h1>
          <StatusBadge status={run.status} />
        </div>
        <p className="text-sm text-muted-foreground font-mono">
          {run.id}
        </p>
        <p className="text-xs text-muted-foreground">
          Created {new Date(run.createdAt).toLocaleString()}
          {run.updatedAt !== run.createdAt &&
            ` | Updated ${new Date(run.updatedAt).toLocaleString()}`}
        </p>
      </div>

      <PipelineStepper status={run.status} />

      {run.status === "FAILED" && run.errorMessage && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <h3 className="text-sm font-medium text-destructive">
            Pipeline Failed
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {run.errorMessage}
          </p>
        </div>
      )}

      {requirements && requirements.length > 0 && (
        <RequirementsList requirements={requirements} />
      )}

      {run.status === "AWAITING_APPROVAL" && (
        <ApprovalActions runId={run.id} />
      )}

      {(run.status === "CODING" || run.status === "SUPERVISING") && (
        <div className="rounded-lg border p-4 text-center text-sm text-muted-foreground">
          Code generation in progress...
        </div>
      )}

      {run.status === "COMPLETE" && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-950">
          <h3 className="text-sm font-medium text-green-700 dark:text-green-300">
            Pipeline Complete
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            The pipeline has finished successfully.
          </p>
        </div>
      )}
    </div>
  );
}
