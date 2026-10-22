"use client";

import React, { useState, useTransition, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  X,
  Trash2,
  Star,
  Search,
  Loader2,
  MessageSquare,
} from "lucide-react";
import { toast } from "sonner";

import {
  WorkspaceBadge,
  WorkspaceButton,
  WorkspaceEmptyState,
  WorkspaceTable,
  WorkspaceTableBody,
  WorkspaceTableCell,
  WorkspaceTableHead,
  WorkspaceTableHeader,
  WorkspaceTableRow,
} from "@/components/workspace/ui";
import WorkspaceTabs from "@/components/workspace/ui/WorkspaceTabs";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export interface SerializedReview {
  id: string;
  productId: string;
  authorName: string;
  authorEmail: string | null;
  rating: number;
  title: string | null;
  content: string;
  status: "PENDING" | "PUBLISHED" | "REJECTED" | "ARCHIVED";
  createdAt: string;
}

export interface ReviewsModerationClientProps {
  initialReviews: SerializedReview[];
  counts: {
    pending: number;
    published: number;
    rejected: number;
    total: number;
  };
}

export default function ReviewsModerationClient({
  initialReviews,
  counts,
}: ReviewsModerationClientProps) {
  const router = useRouter();
  const [isPendingTransition, startTransition] = useTransition();

  // Local state for active tab and product filter
  const [activeTab, setActiveTab] = useState<string>("PENDING");
  const [productFilter, setProductFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // In-flight mutation tracking to prevent duplicate actions with specific action awareness
  const [actionInProgress, setActionInProgress] = useState<Record<string, "PUBLISHED" | "REJECTED" | "DELETE" | null>>({});

  // Delete confirmation dialog state
  const [reviewToDelete, setReviewToDelete] = useState<SerializedReview | null>(null);

  // Tabs definition with real counts from server, dynamically scoped when filtering by product
  const tabs = useMemo(() => {
    if (productFilter === "all") {
      return [
        { id: "PENDING", label: "Pending Approval", count: counts.pending },
        { id: "PUBLISHED", label: "Published", count: counts.published },
        { id: "REJECTED", label: "Rejected", count: counts.rejected },
        { id: "ALL", label: "All Reviews", count: counts.total },
      ];
    }
    const scopedReviews = initialReviews.filter(
      (r) => r.productId.toLowerCase() === productFilter.toLowerCase()
    );
    const pending = scopedReviews.filter((r) => r.status === "PENDING").length;
    const published = scopedReviews.filter((r) => r.status === "PUBLISHED").length;
    const rejected = scopedReviews.filter((r) => r.status === "REJECTED").length;

    return [
      { id: "PENDING", label: "Pending Approval", count: pending },
      { id: "PUBLISHED", label: "Published", count: published },
      { id: "REJECTED", label: "Rejected", count: rejected },
      { id: "ALL", label: "All Reviews", count: scopedReviews.length },
    ];
  }, [counts, initialReviews, productFilter]);

  // Filter reviews based on active tab, product, and search query
  const filteredReviews = useMemo(() => {
    return initialReviews.filter((review) => {
      // Tab filter
      if (activeTab !== "ALL" && review.status !== activeTab) {
        return false;
      }
      // Product filter
      if (productFilter !== "all" && review.productId.toLowerCase() !== productFilter.toLowerCase()) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesAuthor = review.authorName.toLowerCase().includes(query);
        const matchesEmail = review.authorEmail?.toLowerCase().includes(query) ?? false;
        const matchesTitle = review.title?.toLowerCase().includes(query) ?? false;
        const matchesContent = review.content.toLowerCase().includes(query);
        return matchesAuthor || matchesEmail || matchesTitle || matchesContent;
      }
      return true;
    });
  }, [initialReviews, activeTab, productFilter, searchQuery]);

  // Handle status update (PUBLISHED or REJECTED)
  const handleUpdateStatus = async (
    review: SerializedReview,
    newStatus: "PUBLISHED" | "REJECTED"
  ) => {
    if (actionInProgress[review.id]) return;

    setActionInProgress((prev) => ({ ...prev, [review.id]: newStatus }));

    try {
      const res = await fetch(
        `/api/products/${encodeURIComponent(review.productId)}/reviews/${encodeURIComponent(review.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      let errorMessage = `Failed to update review status.`;
      try {
        const json = await res.json();
        if (json?.error) errorMessage = json.error;
      } catch {
        // Response was not JSON
      }

      if (!res.ok) {
        throw new Error(errorMessage);
      }

      toast.success(
        newStatus === "PUBLISHED"
          ? `Review from "${review.authorName}" published successfully.`
          : `Review from "${review.authorName}" marked as rejected.`
      );

      startTransition(() => {
        router.refresh();
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      toast.error(message);
    } finally {
      setActionInProgress((prev) => ({ ...prev, [review.id]: null }));
    }
  };

  // Handle review deletion after confirmation
  const handleConfirmDelete = async () => {
    if (!reviewToDelete) return;
    const review = reviewToDelete;
    setReviewToDelete(null);

    setActionInProgress((prev) => ({ ...prev, [review.id]: "DELETE" }));

    try {
      const res = await fetch(
        `/api/products/${encodeURIComponent(review.productId)}/reviews/${encodeURIComponent(review.id)}`,
        {
          method: "DELETE",
        }
      );

      let errorMessage = `Failed to delete review.`;
      try {
        const json = await res.json();
        if (json?.error) errorMessage = json.error;
      } catch {
        // Response was not JSON
      }

      if (!res.ok) {
        throw new Error(errorMessage);
      }

      toast.success(`Review from "${review.authorName}" deleted successfully.`);

      startTransition(() => {
        router.refresh();
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to delete review.";
      toast.error(message);
    } finally {
      setActionInProgress((prev) => ({ ...prev, [review.id]: null }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Moderation Controls: Tabs + Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <WorkspaceTabs
          tabs={tabs}
          activeTab={activeTab}
          onChange={(id: string) => setActiveTab(id)}
        />

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Product Filter */}
          <select
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            className="h-8 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-2.5 text-xs text-[var(--workspace-text)] focus:outline-none focus:ring-1 focus:ring-[var(--workspace-primary)]"
            aria-label="Filter reviews by product"
          >
            <option value="all">All Products</option>
            <option value="nymbo">NYMBO</option>
            <option value="aforden">Aforden</option>
          </select>

          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--workspace-text-muted)]" />
            <input
              type="text"
              placeholder="Search reviewer or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search reviews by reviewer or content"
              className="h-8 w-48 sm:w-64 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface)] pl-8 pr-3 text-xs text-[var(--workspace-text)] placeholder:text-[var(--workspace-text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--workspace-primary)]"
            />
          </div>
        </div>
      </div>

      {/* Reviews Table or Empty State */}
      {filteredReviews.length === 0 ? (
        <WorkspaceEmptyState
          icon={MessageSquare}
          title={
            searchQuery.trim()
              ? "No reviews match your search"
              : activeTab === "PENDING"
              ? "No pending reviews to moderate"
              : activeTab === "PUBLISHED"
              ? "No published reviews yet"
              : activeTab === "REJECTED"
              ? "No rejected reviews"
              : "No reviews found"
          }
          description={
            searchQuery.trim()
              ? `No reviews found matching "${searchQuery.trim()}". Try clearing your search or adjusting your filters.`
              : activeTab === "PENDING"
              ? "All submitted reviews have been moderated. New submissions from users will appear here."
              : "Reviews submitted by community members will display here according to the selected filter."
          }
        />
      ) : (
        <WorkspaceTable>
          <WorkspaceTableHeader>
            <WorkspaceTableRow>
              <WorkspaceTableHead className="w-28">Product</WorkspaceTableHead>
              <WorkspaceTableHead className="w-28">Rating</WorkspaceTableHead>
              <WorkspaceTableHead>Review</WorkspaceTableHead>
              <WorkspaceTableHead className="w-48">Author</WorkspaceTableHead>
              <WorkspaceTableHead className="w-32">Status</WorkspaceTableHead>
              <WorkspaceTableHead className="w-40 text-right">Actions</WorkspaceTableHead>
            </WorkspaceTableRow>
          </WorkspaceTableHeader>
          <WorkspaceTableBody>
            {filteredReviews.map((review) => {
              const currentAction = actionInProgress[review.id];
              const inProgress = Boolean(currentAction) || isPendingTransition;

              return (
                <WorkspaceTableRow key={review.id}>
                  {/* Product Column */}
                  <WorkspaceTableCell>
                    <span className="font-mono text-xs font-bold uppercase tracking-wide text-[var(--workspace-text)]">
                      {review.productId}
                    </span>
                  </WorkspaceTableCell>

                  {/* Rating Stars */}
                  <WorkspaceTableCell>
                    <div className="flex items-center gap-1 text-amber-500">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={13}
                          className={
                            review.rating >= star
                              ? "fill-amber-500 text-amber-500"
                              : "text-[var(--workspace-border-strong)]"
                          }
                        />
                      ))}
                      <span className="ml-1 text-[11px] font-mono font-bold text-[var(--workspace-text)]">
                        {review.rating}
                      </span>
                    </div>
                  </WorkspaceTableCell>

                  {/* Review Title & Content */}
                  <WorkspaceTableCell>
                    <div className="max-w-md space-y-1">
                      {review.title && (
                        <p className="font-semibold text-xs text-[var(--workspace-text)]">
                          {review.title}
                        </p>
                      )}
                      <p className="text-xs text-[var(--workspace-text-muted)] line-clamp-3">
                        {review.content}
                      </p>
                      <p className="text-[10px] font-mono text-[var(--workspace-text-muted)]/70">
                        Submitted on{" "}
                        {new Date(review.createdAt).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </WorkspaceTableCell>

                  {/* Author Info */}
                  <WorkspaceTableCell>
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-[var(--workspace-text)]">
                        {review.authorName}
                      </p>
                      {review.authorEmail ? (
                        <p className="text-[11px] font-mono text-[var(--workspace-text-muted)] truncate max-w-[170px]">
                          {review.authorEmail}
                        </p>
                      ) : (
                        <span className="inline-block text-[10px] font-mono text-[var(--workspace-text-muted)]">
                          Guest Submission
                        </span>
                      )}
                    </div>
                  </WorkspaceTableCell>

                  {/* Status Badge */}
                  <WorkspaceTableCell>
                    <WorkspaceBadge
                      variant={
                        review.status === "PUBLISHED"
                          ? "success"
                          : review.status === "PENDING"
                          ? "warning"
                          : review.status === "REJECTED"
                          ? "danger"
                          : "neutral"
                      }
                    >
                      {review.status}
                    </WorkspaceBadge>
                  </WorkspaceTableCell>

                  {/* Moderation Actions */}
                  <WorkspaceTableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {/* Approve Button */}
                      {review.status !== "PUBLISHED" && (
                        <WorkspaceButton
                          variant="primary"
                          size="sm"
                          onClick={() => handleUpdateStatus(review, "PUBLISHED")}
                          disabled={inProgress}
                          title="Approve and publish review"
                        >
                          {currentAction === "PUBLISHED" ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            <Check className="h-3 w-3" />
                          )}
                          <span>Approve</span>
                        </WorkspaceButton>
                      )}

                      {/* Reject Button */}
                      {review.status !== "REJECTED" && (
                        <WorkspaceButton
                          variant="outline"
                          size="sm"
                          onClick={() => handleUpdateStatus(review, "REJECTED")}
                          disabled={inProgress}
                          title="Reject review"
                        >
                          {currentAction === "REJECTED" ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            <X className="h-3 w-3" />
                          )}
                          <span>Reject</span>
                        </WorkspaceButton>
                      )}

                      {/* Delete Button with Confirmation Dialog */}
                      <WorkspaceButton
                        variant="ghost"
                        size="icon"
                        onClick={() => setReviewToDelete(review)}
                        disabled={inProgress}
                        className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/30"
                        title="Delete review permanently"
                      >
                        {currentAction === "DELETE" ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </WorkspaceButton>
                    </div>
                  </WorkspaceTableCell>
                </WorkspaceTableRow>
              );
            })}
          </WorkspaceTableBody>
        </WorkspaceTable>
      )}

      {/* Delete Confirmation Alert Dialog */}
      <AlertDialog
        open={Boolean(reviewToDelete)}
        onOpenChange={(open) => {
          if (!open) setReviewToDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Permanently delete review?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the review by &quot;
              {reviewToDelete?.authorName}&quot;? This action cannot be undone and
              will remove the record completely.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete Review
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
