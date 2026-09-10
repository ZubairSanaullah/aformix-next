import type { KnowledgeArticleStatus } from "./types";

const STATUS_STYLES: Record<KnowledgeArticleStatus, string> = {
    DRAFT: "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300",
    PUBLISHED: "border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-950/40 dark:text-green-300",
    ARCHIVED: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300",
};

const STATUS_LABELS: Record<KnowledgeArticleStatus, string> = {
    DRAFT: "Draft",
    PUBLISHED: "Published",
    ARCHIVED: "Archived",
};

interface KnowledgeStatusBadgeProps {
    status: KnowledgeArticleStatus;
}

export default function KnowledgeStatusBadge({
    status,
}: KnowledgeStatusBadgeProps) {
    return (
        <span
            className={`inline-flex items-center rounded-full border px-2 py-1 text-[10px] font-medium ${STATUS_STYLES[status]}`}
        >
            {STATUS_LABELS[status]}
        </span>
    );
}
