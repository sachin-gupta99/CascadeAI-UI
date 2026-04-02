import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "./status-badge";
import type { PipelineRun } from "@/types/api";

function timeAgo(dateStr: string): string {
  const seconds = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 1000,
  );
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function RunCard({ run }: { run: PipelineRun }) {
  return (
    <Link to={`/runs/${run.id}`}>
      <Card className="transition-colors hover:bg-accent/50 cursor-pointer">
        <CardContent className="flex items-center justify-between p-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-muted-foreground">
                {run.id.slice(0, 8)}
              </span>
              <StatusBadge status={run.status} />
            </div>
            <span className="text-sm font-medium">
              {run.transcriptFileName}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            {timeAgo(run.createdAt)}
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
