"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { AlertTriangle, RotateCw } from "lucide-react";

import { cn } from "@/lib/utils";
import WorkspaceButton from "./WorkspaceButton";

export interface WorkspaceErrorStateProps {
    icon?: LucideIcon;
    title?: string;
    description?: string;
    error?: Error & { digest?: string };
    retryLabel?: string;
    onRetry?: () => void;
    actionLabel?: string;
    actionHref?: string;
    compact?: boolean;
    children?: ReactNode;
    className?: string;
}

export default function WorkspaceErrorState({
    icon: Icon = AlertTriangle,
    title = "Something went wrong",
    description = "An unexpected error occurred while loading this section. Please try again.",
    error,
    retryLabel = "Try again",
    onRetry,
    actionLabel,
    actionHref,
    compact = false,
    children,
    className,
}: WorkspaceErrorStateProps) {
    return (
        <div
            role="alert"
            aria-live="assertive"
            className={cn(
                "flex flex-col items-center justify-center rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] text-center",
                compact ? "min-h-36 px-4 py-6" : "min-h-60 px-6 py-10",
                className
            )}
        >
            <div
                className={cn(
                    "flex items-center justify-center rounded-xl bg-[var(--workspace-danger-soft,rgba(239,68,68,0.10))]",
                    compact ? "mb-3 h-8 w-8" : "mb-4 h-10 w-10"
                )}
            >
                <Icon
                    className={cn(
                        "text-[var(--workspace-danger,#ef4444)]",
                        compact ? "h-4 w-4" : "h-5 w-5"
                    )}
                />
            </div>

            <h3
                className={cn(
                    "font-semibold text-[var(--workspace-text)]",
                    compact ? "text-xs" : "text-sm"
                )}
            >
                {title}
            </h3>

            {description && (
                <p
                    className={cn(
                        "max-w-sm leading-5 text-[var(--workspace-text-muted)]",
                        compact ? "mt-1 text-[11px]" : "mt-1.5 text-xs"
                    )}
                >
                    {description}
                </p>
            )}

            {error?.digest && (
                <p className="mt-1 font-mono text-[10px] text-[var(--workspace-text-subtle)]">
                    Error reference: {error.digest}
                </p>
            )}

            {(onRetry || (actionLabel && actionHref) || children) && (
                <div
                    className={cn(
                        "flex flex-wrap items-center justify-center gap-2",
                        compact ? "mt-3" : "mt-4"
                    )}
                >
                    {actionLabel && actionHref && (
                        <Link href={actionHref}>
                            <WorkspaceButton size="sm" variant="secondary">
                                {actionLabel}
                            </WorkspaceButton>
                        </Link>
                    )}

                    {onRetry && (
                        <WorkspaceButton size="sm" onClick={onRetry}>
                            <RotateCw className="h-3.5 w-3.5" />
                            {retryLabel}
                        </WorkspaceButton>
                    )}

                    {children}
                </div>
            )}
        </div>
    );
}
