import * as React from "react";
import { AlertCircle, Inbox } from "lucide-react";

import { cn } from "@/lib/utils";
import { AlertBanner } from "./AlertBanner";
import { EmptyState } from "./EmptyState";
import { SkeletonLoader } from "./SkeletonLoader";

export type DataStateStatus = "loading" | "error" | "empty" | "ready";

export interface DataStateProps {
  status: DataStateStatus;
  children: React.ReactNode;
  loadingPreset?: React.ComponentProps<typeof SkeletonLoader>["preset"];
  loadingCount?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  errorTitle?: string;
  errorDescription?: string;
  className?: string;
}

export function DataState({
  status,
  children,
  loadingPreset = "table",
  loadingCount = 4,
  emptyTitle = "No data yet",
  emptyDescription,
  errorTitle = "Unable to load data",
  errorDescription,
  className
}: DataStateProps) {
  if (status === "loading") {
    return <SkeletonLoader preset={loadingPreset} count={loadingCount} className={className} />;
  }

  if (status === "error") {
    return (
      <AlertBanner tone="danger" title={errorTitle} icon={AlertCircle} className={className}>
        {errorDescription}
      </AlertBanner>
    );
  }

  if (status === "empty") {
    return <EmptyState icon={Inbox} title={emptyTitle} description={emptyDescription} className={className} />;
  }

  return <div className={cn("min-w-0", className)}>{children}</div>;
}
