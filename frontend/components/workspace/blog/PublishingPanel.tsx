"use client";

import { useEffect, useState } from "react";
import {
    AlertTriangle,
    Archive,
    CheckCircle2,
    Clock,
    FileEdit,
    Loader2,
    MessageSquare,
    RotateCcw,
    Send,
    ShieldAlert,
    XCircle,
} from "lucide-react";
import { toast } from "sonner";

import WorkspaceCard from "@/components/workspace/ui/WorkspaceCard";
import WorkspaceBadge from "@/components/workspace/ui/WorkspaceBadge";
import WorkspaceButton from "@/components/workspace/ui/WorkspaceButton";
import { formatDate } from "@/utils/format-date";
import { cn } from "@/lib/utils";
import type { PostStatus } from "@prisma/client";

interface PublishingPanelProps {
    postId: string;
    status: PostStatus;
    currentUserRole?: "ADMIN" | "USER" | string;
    isAuthor?: boolean;
    rejectionReason?: string | null;
    submittedAt?: Date | string | null;
    reviewedAt?: Date | string | null;
    onStatusChange?: (newStatus: PostStatus, postData?: any) => void;
}

function getStatusBadgeConfig(status: PostStatus): {
    variant: "default" | "neutral" | "success" | "warning" | "danger" | "info";
    label: string;
} {
    switch (status) {
        case "PUBLISHED":
            return { variant: "success", label: "Published" };
        case "PENDING_REVIEW":
            return { variant: "info", label: "Pending Review" };
        case "CHANGES_REQUESTED":
            return { variant: "warning", label: "Changes Requested" };
        case "REJECTED":
            return { variant: "danger", label: "Rejected" };
        case "ARCHIVED":
            return { variant: "default", label: "Archived" };
        case "DRAFT":
        default:
            return { variant: "neutral", label: "Draft" };
    }
}

export default function PublishingPanel({
    postId,
    status,
    currentUserRole = "USER",
    isAuthor = true,
    rejectionReason = null,
    submittedAt = null,
    reviewedAt = null,
    onStatusChange,
}: PublishingPanelProps) {
    const [currentStatus, setCurrentStatus] = useState<PostStatus>(status);
    const [localReason, setLocalReason] = useState<string | null>(rejectionReason ?? null);
    const [localSubmittedAt, setLocalSubmittedAt] = useState<Date | string | null>(submittedAt ?? null);
    const [loading, setLoading] = useState(false);

    // Admin review decision form state
    const [activeAction, setActiveAction] = useState<"CHANGES_REQUESTED" | "REJECTED" | null>(null);
    const [reason, setReason] = useState("");
    const [reasonError, setReasonError] = useState<string | null>(null);

    // Keep props in sync if parent state updates
    useEffect(() => {
        setCurrentStatus(status);
    }, [status]);

    useEffect(() => {
        setLocalReason(rejectionReason ?? null);
    }, [rejectionReason]);

    useEffect(() => {
        setLocalSubmittedAt(submittedAt ?? null);
    }, [submittedAt]);

    const isAdmin = currentUserRole === "ADMIN";
    const badgeConfig = getStatusBadgeConfig(currentStatus);

    async function updateStatus(
        targetStatus: PostStatus,
        reviewReason?: string
    ) {
        try {
            setLoading(true);

            const bodyPayload: { status: PostStatus; reason?: string } = {
                status: targetStatus,
            };

            if (reviewReason) {
                bodyPayload.reason = reviewReason;
            }

            const response = await fetch(`/api/posts/${postId}/status`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(bodyPayload),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                if (response.status === 409) {
                    toast.error(
                        "Conflict: The post was concurrently modified or its status was changed. Please refresh the page."
                    );
                } else if (response.status === 403) {
                    toast.error(
                        data.message ||
                            "Forbidden: You do not have permission to perform this status transition."
                    );
                } else if (response.status === 410) {
                    toast.error(
                        "This post is in Trash and cannot have its status updated."
                    );
                } else {
                    toast.error(
                        data.message || "Failed to update publishing status."
                    );
                }
                return;
            }

            setCurrentStatus(targetStatus);
            setActiveAction(null);
            setReason("");
            setReasonError(null);

            if (targetStatus === "PENDING_REVIEW") {
                setLocalSubmittedAt(data.post?.submittedAt ?? new Date());
                setLocalReason(null);
                toast.success("Post submitted for editorial review.");
            } else if (targetStatus === "PUBLISHED") {
                setLocalReason(null);
                toast.success("Post published successfully.");
            } else if (targetStatus === "CHANGES_REQUESTED") {
                setLocalReason(reviewReason ?? null);
                toast.success("Requested changes sent to the author.");
            } else if (targetStatus === "REJECTED") {
                setLocalReason(reviewReason ?? null);
                toast.success("Post rejected.");
            } else if (targetStatus === "ARCHIVED") {
                toast.success("Post archived.");
            } else if (targetStatus === "DRAFT") {
                setLocalReason(null);
                setLocalSubmittedAt(null);
                toast.success("Post restored to draft.");
            } else {
                toast.success("Publishing status updated.");
            }

            if (onStatusChange) {
                onStatusChange(targetStatus, data.post);
            }
        } catch (error) {
            console.error(error);
            toast.error("Network error: Failed to update publishing status.");
        } finally {
            setLoading(false);
        }
    }

    function handleStartReview(action: "CHANGES_REQUESTED" | "REJECTED") {
        setActiveAction(action);
        setReason("");
        setReasonError(null);
    }

    function handleCancelReview() {
        setActiveAction(null);
        setReason("");
        setReasonError(null);
    }

    function handleSubmitReviewDecision() {
        if (!activeAction) return;

        const trimmedReason = reason.trim();
        if (trimmedReason.length < 5) {
            setReasonError("Reason must be at least 5 characters long.");
            return;
        }

        updateStatus(activeAction, trimmedReason);
    }

    return (
        <WorkspaceCard padding="md" className="space-y-4">
            {/* Header: Title and Status Badge */}
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-sm font-semibold text-[var(--workspace-text)]">
                        Publishing
                    </h2>
                    <p className="mt-0.5 text-[10px] text-[var(--workspace-text-muted)]">
                        Lifecycle &amp; review workflow
                    </p>
                </div>

                <WorkspaceBadge variant={badgeConfig.variant}>
                    {badgeConfig.label}
                </WorkspaceBadge>
            </div>

            {/* Writer Experience */}
            {!isAdmin && (
                <div className="space-y-3 pt-1">
                    {/* Draft, Changes Requested, or Rejected */}
                    {(currentStatus === "DRAFT" ||
                        currentStatus === "CHANGES_REQUESTED" ||
                        currentStatus === "REJECTED") && (
                        <div className="space-y-3">
                            {/* Feedback Notice if post was returned with notes */}
                            {localReason && (
                                <div className="space-y-1.5 rounded-lg border border-amber-200/70 bg-amber-50/60 p-2.5 text-xs text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-200">
                                    <div className="flex items-center gap-1.5 font-medium text-[11px] text-amber-800 dark:text-amber-300">
                                        <MessageSquare className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                                        Reviewer Feedback
                                    </div>
                                    <blockquote className="border-l-2 border-amber-400 pl-2 text-[11px] italic dark:border-amber-600">
                                        &ldquo;{localReason}&rdquo;
                                    </blockquote>
                                    <p className="text-[10px] text-amber-700 dark:text-amber-400">
                                        Address the requested revisions before resubmitting.
                                    </p>
                                </div>
                            )}

                            {isAuthor ? (
                                <div className="space-y-2">
                                    <WorkspaceButton
                                        className="w-full"
                                        size="sm"
                                        disabled={loading}
                                        onClick={() =>
                                            updateStatus("PENDING_REVIEW")
                                        }
                                    >
                                        {loading ? (
                                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        ) : (
                                            <Send className="h-3.5 w-3.5" />
                                        )}
                                        {currentStatus === "DRAFT"
                                            ? "Submit for Review"
                                            : "Resubmit for Review"}
                                    </WorkspaceButton>
                                    <p className="text-[10px] text-center text-[var(--workspace-text-subtle)]">
                                        Submitting sends this draft to editorial review and locks editing.
                                    </p>
                                </div>
                            ) : (
                                <p className="rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface-soft)] p-2.5 text-center text-xs text-[var(--workspace-text-muted)]">
                                    Only the post author or an administrator can submit this post for review.
                                </p>
                            )}
                        </div>
                    )}

                    {/* Pending Review */}
                    {currentStatus === "PENDING_REVIEW" && (
                        <div className="space-y-2 rounded-lg border border-sky-200/70 bg-sky-50/60 p-3 text-xs text-sky-900 dark:border-sky-900/40 dark:bg-sky-950/30 dark:text-sky-200">
                            <div className="flex items-center gap-1.5 font-medium">
                                <Clock className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                                Awaiting Editorial Review
                            </div>
                            <p className="text-[11px] text-sky-700 dark:text-sky-300">
                                This post is in the review queue. Content editing is locked while awaiting an administrator&apos;s decision.
                            </p>
                            {localSubmittedAt && (
                                <p className="border-t border-sky-200/60 pt-1.5 text-[10px] text-sky-600/80 dark:border-sky-800/40 dark:text-sky-400/80">
                                    Submitted {formatDate(new Date(localSubmittedAt))}
                                </p>
                            )}
                        </div>
                    )}

                    {/* Published */}
                    {currentStatus === "PUBLISHED" && (
                        <div className="space-y-2 rounded-lg border border-green-200/60 bg-green-50/50 p-3 text-xs text-green-900 dark:border-green-900/40 dark:bg-green-950/30 dark:text-green-200">
                            <div className="flex items-center gap-1.5 font-medium">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />
                                Published &amp; Live
                            </div>
                            <p className="text-[11px] text-green-700 dark:text-green-300">
                                This post is published on the blog. Only administrators can modify or archive live content.
                            </p>
                        </div>
                    )}

                    {/* Archived */}
                    {currentStatus === "ARCHIVED" && (
                        <div className="space-y-2 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface-soft)] p-3 text-xs text-[var(--workspace-text-muted)]">
                            <div className="flex items-center gap-1.5 font-medium text-[var(--workspace-text)]">
                                <Archive className="h-4 w-4 shrink-0" />
                                Archived Post
                            </div>
                            <p className="text-[11px]">
                                This post is archived and hidden from the public blog. Only administrators can restore it.
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* Admin Experience */}
            {isAdmin && (
                <div className="space-y-3 pt-1">
                    {/* Pending Review Decision Workflow */}
                    {currentStatus === "PENDING_REVIEW" && (
                        <div className="space-y-3">
                            {/* Pending Header Banner */}
                            <div className="space-y-1.5 rounded-lg border border-sky-200/70 bg-sky-50/60 p-2.5 text-xs text-sky-900 dark:border-sky-900/40 dark:bg-sky-950/30 dark:text-sky-200">
                                <div className="flex items-center gap-1.5 font-medium">
                                    <Clock className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                                    Review Required
                                </div>
                                <p className="text-[11px] text-sky-700 dark:text-sky-300">
                                    Author submitted this post for publication review.
                                </p>
                                {localSubmittedAt && (
                                    <p className="text-[10px] text-sky-600/80 dark:text-sky-400/80">
                                        Submitted {formatDate(new Date(localSubmittedAt))}
                                    </p>
                                )}
                            </div>

                            {/* Inline Review Decision Reason Form */}
                            {activeAction ? (
                                <div className="space-y-2.5 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface-soft)] p-3">
                                    <div className="flex items-center justify-between">
                                        <label className="text-xs font-semibold text-[var(--workspace-text)]">
                                            {activeAction === "CHANGES_REQUESTED"
                                                ? "Request Changes Feedback"
                                                : "Rejection Reason"}
                                        </label>
                                        <span className="text-[10px] text-[var(--workspace-text-subtle)]">
                                            min 5 characters
                                        </span>
                                    </div>

                                    <textarea
                                        rows={3}
                                        value={reason}
                                        disabled={loading}
                                        onChange={(e) => {
                                            setReason(e.target.value);
                                            if (
                                                reasonError &&
                                                e.target.value.trim().length >= 5
                                            ) {
                                                setReasonError(null);
                                            }
                                        }}
                                        placeholder={
                                            activeAction === "CHANGES_REQUESTED"
                                                ? "Provide actionable feedback for the author on required revisions..."
                                                : "Explain why this post cannot be published..."
                                        }
                                        className="w-full rounded-md border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-2 text-xs text-[var(--workspace-text)] outline-none transition focus:border-[var(--workspace-primary)] focus:ring-2 focus:ring-[var(--workspace-primary)]/10"
                                    />

                                    {reasonError && (
                                        <p className="text-[11px] font-medium text-red-500">
                                            {reasonError}
                                        </p>
                                    )}

                                    <div className="flex items-center gap-2 pt-1">
                                        <WorkspaceButton
                                            size="sm"
                                            variant={
                                                activeAction === "REJECTED"
                                                    ? "danger"
                                                    : "primary"
                                            }
                                            disabled={loading}
                                            onClick={
                                                handleSubmitReviewDecision
                                            }
                                        >
                                            {loading ? (
                                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                            ) : activeAction ===
                                              "CHANGES_REQUESTED" ? (
                                                <MessageSquare className="h-3.5 w-3.5" />
                                            ) : (
                                                <XCircle className="h-3.5 w-3.5" />
                                            )}
                                            {activeAction === "CHANGES_REQUESTED"
                                                ? "Send Feedback"
                                                : "Confirm Rejection"}
                                        </WorkspaceButton>

                                        <WorkspaceButton
                                            size="sm"
                                            variant="ghost"
                                            disabled={loading}
                                            onClick={handleCancelReview}
                                        >
                                            Cancel
                                        </WorkspaceButton>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <WorkspaceButton
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                                        size="sm"
                                        disabled={loading}
                                        onClick={() =>
                                            updateStatus("PUBLISHED")
                                        }
                                    >
                                        {loading ? (
                                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        ) : (
                                            <CheckCircle2 className="h-3.5 w-3.5" />
                                        )}
                                        Publish Post
                                    </WorkspaceButton>

                                    <WorkspaceButton
                                        variant="outline"
                                        className="w-full text-amber-700 hover:bg-amber-50 hover:border-amber-300 dark:text-amber-300 dark:hover:bg-amber-950/40 dark:hover:border-amber-800"
                                        size="sm"
                                        disabled={loading}
                                        onClick={() =>
                                            handleStartReview("CHANGES_REQUESTED")
                                        }
                                    >
                                        <MessageSquare className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                                        Request Changes
                                    </WorkspaceButton>

                                    <WorkspaceButton
                                        variant="outline"
                                        className="w-full text-red-600 hover:bg-red-50 hover:border-red-300 dark:text-red-400 dark:hover:bg-red-950/40 dark:hover:border-red-800"
                                        size="sm"
                                        disabled={loading}
                                        onClick={() =>
                                            handleStartReview("REJECTED")
                                        }
                                    >
                                        <XCircle className="h-3.5 w-3.5 text-red-500 dark:text-red-400" />
                                        Reject Post
                                    </WorkspaceButton>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Draft, Changes Requested, or Rejected Admin Options */}
                    {(currentStatus === "DRAFT" ||
                        currentStatus === "CHANGES_REQUESTED" ||
                        currentStatus === "REJECTED") && (
                        <div className="space-y-3">
                            {localReason && (
                                <div className="space-y-1.5 rounded-lg border border-amber-200/70 bg-amber-50/60 p-2.5 text-xs text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-200">
                                    <div className="flex items-center gap-1.5 font-medium text-[11px] text-amber-800 dark:text-amber-300">
                                        <MessageSquare className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                                        Existing Review Feedback
                                    </div>
                                    <blockquote className="border-l-2 border-amber-400 pl-2 text-[11px] italic dark:border-amber-600">
                                        &ldquo;{localReason}&rdquo;
                                    </blockquote>
                                </div>
                            )}

                            <WorkspaceButton
                                className="w-full"
                                size="sm"
                                disabled={loading}
                                onClick={() =>
                                    updateStatus("PENDING_REVIEW")
                                }
                            >
                                {loading ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                    <Send className="h-3.5 w-3.5" />
                                )}
                                {currentStatus === "DRAFT"
                                    ? "Submit for Review"
                                    : "Resubmit for Review"}
                            </WorkspaceButton>
                            <p className="text-[10px] text-center text-[var(--workspace-text-subtle)]">
                                Note: Posts must enter the review queue before they can be published.
                            </p>
                        </div>
                    )}

                    {/* Published Post Admin Options */}
                    {currentStatus === "PUBLISHED" && (
                        <div className="space-y-2">
                            <div className="rounded-lg border border-green-200/60 bg-green-50/50 p-2.5 text-xs text-green-900 dark:border-green-900/40 dark:bg-green-950/30 dark:text-green-200">
                                <div className="flex items-center gap-1.5 font-medium">
                                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-600 dark:text-green-400" />
                                    Post is Live
                                </div>
                                <p className="mt-0.5 text-[10px] text-green-700 dark:text-green-300">
                                    Archiving will remove this post from public listing while preserving all data.
                                </p>
                            </div>

                            <WorkspaceButton
                                variant="outline"
                                className="w-full"
                                size="sm"
                                disabled={loading}
                                onClick={() => updateStatus("ARCHIVED")}
                            >
                                {loading ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                    <Archive className="h-3.5 w-3.5" />
                                )}
                                Archive Post
                            </WorkspaceButton>
                        </div>
                    )}

                    {/* Archived Post Admin Options */}
                    {currentStatus === "ARCHIVED" && (
                        <div className="space-y-2">
                            <div className="rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface-soft)] p-2.5 text-xs text-[var(--workspace-text-muted)]">
                                <div className="flex items-center gap-1.5 font-medium text-[var(--workspace-text)]">
                                    <Archive className="h-3.5 w-3.5 shrink-0" />
                                    Archived
                                </div>
                                <p className="mt-0.5 text-[10px]">
                                    Restoring will reset this post back to Draft status for further editing.
                                </p>
                            </div>

                            <WorkspaceButton
                                variant="outline"
                                className="w-full"
                                size="sm"
                                disabled={loading}
                                onClick={() => updateStatus("DRAFT")}
                            >
                                {loading ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                    <RotateCcw className="h-3.5 w-3.5" />
                                )}
                                Restore to Draft
                            </WorkspaceButton>
                        </div>
                    )}
                </div>
            )}

            {/* Panel Footer Information */}
            <div className="flex items-center gap-2 border-t border-[var(--workspace-border)] pt-3 text-[10px] text-[var(--workspace-text-subtle)]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span>Status changes apply immediately and maintain post content.</span>
            </div>
        </WorkspaceCard>
    );
}