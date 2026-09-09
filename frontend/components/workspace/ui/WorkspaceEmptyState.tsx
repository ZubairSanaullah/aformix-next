import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import WorkspaceButton from "./WorkspaceButton";

interface WorkspaceEmptyStateProps {
    icon?: LucideIcon;
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
    actionHref?: string;
    compact?: boolean;
    children?: ReactNode;
    className?: string;
}

export default function WorkspaceEmptyState({
    icon: Icon,
    title,
    description,
    actionLabel,
    onAction,
    actionHref,
    compact = false,
    children,
    className,
}: WorkspaceEmptyStateProps) {
    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--workspace-border-strong)] bg-[var(--workspace-surface)] text-center",
                compact ? "min-h-36 px-4 py-6" : "min-h-60 px-6 py-10",
                className
            )}
        >
            {Icon && (
                <div
                    className={cn(
                        "flex items-center justify-center rounded-xl bg-[var(--workspace-primary-soft)]",
                        compact ? "mb-3 h-8 w-8" : "mb-4 h-10 w-10"
                    )}
                >
                    <Icon
                        className={cn(
                            "text-[var(--workspace-primary)]",
                            compact ? "h-4 w-4" : "h-5 w-5"
                        )}
                    />
                </div>
            )}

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

            {actionLabel && actionHref && (
                <Link href={actionHref} className={compact ? "mt-3" : "mt-4"}>
                    <WorkspaceButton size="sm">
                        {actionLabel}
                    </WorkspaceButton>
                </Link>
            )}

            {actionLabel && onAction && !actionHref && (
                <WorkspaceButton
                    size="sm"
                    className={compact ? "mt-3" : "mt-4"}
                    onClick={onAction}
                >
                    {actionLabel}
                </WorkspaceButton>
            )}

            {children && (
                <div className={compact ? "mt-3" : "mt-4"}>
                    {children}
                </div>
            )}
        </div>
    );
}