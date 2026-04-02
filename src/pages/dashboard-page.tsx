import { useRuns } from "@/hooks/use-runs";
import { RunCard } from "@/components/pipeline/run-card";
import { CreateRunDialog } from "@/components/pipeline/create-run-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";

export default function DashboardPage() {
  const { data: runs, isLoading, error, refetch } = useRuns();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Pipeline Runs</h1>
        <CreateRunDialog />
      </div>

      {isLoading && <LoadingSkeleton />}

      {error && (
        <ErrorState message={error.message} onRetry={() => refetch()} />
      )}

      {runs && runs.length === 0 && (
        <EmptyState
          title="No pipeline runs yet"
          description="Create your first pipeline run to get started."
          action={<CreateRunDialog />}
        />
      )}

      {runs && runs.length > 0 && (
        <div className="space-y-3">
          {runs.map((run) => (
            <RunCard key={run.id} run={run} />
          ))}
        </div>
      )}
    </div>
  );
}
