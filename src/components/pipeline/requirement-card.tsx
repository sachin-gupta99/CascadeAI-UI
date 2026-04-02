import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Requirement } from "@/types/api";

const PRIORITY_CLASSES = {
  HIGH: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  MEDIUM:
    "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  LOW: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
};

export function RequirementCard({
  requirement,
}: {
  requirement: Requirement;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{requirement.title}</CardTitle>
          <Badge variant="secondary" className={PRIORITY_CLASSES[requirement.priority]}>
            {requirement.priority}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {requirement.description && (
          <p className="text-sm text-muted-foreground">
            {requirement.description}
          </p>
        )}

        {requirement.affectedFiles?.length > 0 && (
          <div>
            <h4 className="text-xs font-medium uppercase text-muted-foreground mb-1">
              Affected Files
            </h4>
            <div className="flex flex-wrap gap-1">
              {requirement.affectedFiles.map((file) => (
                <Badge key={file} variant="outline" className="font-mono text-xs">
                  {file}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {requirement.acceptanceCriteria?.length > 0 && (
          <div>
            <h4 className="text-xs font-medium uppercase text-muted-foreground mb-1">
              Acceptance Criteria
            </h4>
            <ul className="space-y-1">
              {requirement.acceptanceCriteria.map((criterion, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="mt-0.5 h-4 w-4 rounded border flex-shrink-0" />
                  {criterion}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
