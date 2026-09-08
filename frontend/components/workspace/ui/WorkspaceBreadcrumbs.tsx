"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import {
    getWorkspaceBreadcrumbs,
    BreadcrumbItem,
} from "@/constants/workspace-navigation";

export type { BreadcrumbItem };

export interface WorkspaceBreadcrumbsProps {
    items?: BreadcrumbItem[];
    dynamicLeaf?: string;
    className?: string;
}

export default function WorkspaceBreadcrumbs({
    items,
    dynamicLeaf,
    className,
}: WorkspaceBreadcrumbsProps) {
    const pathname = usePathname();

    const resolvedItems =
        items && items.length > 0
            ? items
            : getWorkspaceBreadcrumbs(pathname, dynamicLeaf);

    return (
        <nav aria-label="Breadcrumb" className={className}>
            <ol className="flex items-center gap-1.5 overflow-x-auto text-[10px]">
                <li className="shrink-0">
                    <Link
                        href="/workspace"
                        aria-label="Workspace home"
                        className="text-[var(--workspace-text-subtle)] transition-colors hover:text-[var(--workspace-primary)]"
                    >
                        <Home className="h-3.5 w-3.5" />
                    </Link>
                </li>

                {resolvedItems.map((item, index) => {
                    // Suppress duplicate leading "Workspace" since Home icon links to /workspace
                    if (
                        index === 0 &&
                        item.label.toLowerCase() === "workspace"
                    ) {
                        return null;
                    }

                    const isLast = index === resolvedItems.length - 1;

                    return (
                        <li
                            key={`${item.label}-${index}`}
                            className="flex shrink-0 items-center gap-1.5"
                        >
                            <ChevronRight className="h-3 w-3 text-[var(--workspace-text-subtle)]" />

                            {item.href && !isLast ? (
                                <Link
                                    href={item.href}
                                    className="text-[var(--workspace-text-muted)] transition-colors hover:text-[var(--workspace-primary)]"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span
                                    className={
                                        isLast
                                            ? "font-medium text-[var(--workspace-text)]"
                                            : "text-[var(--workspace-text-muted)]"
                                    }
                                >
                                    {item.label}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}