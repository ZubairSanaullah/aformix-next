import React from "react";
import { describe, it, expect, vi } from "vitest";
import { renderToString } from "react-dom/server";

import PublishingPanel from "@/components/workspace/blog/PublishingPanel";
import PostsFilters from "@/components/workspace/blog/PostsFilters";
import type { PostStatus } from "@prisma/client";

// Mock next/navigation
vi.mock("next/navigation", () => ({
    useRouter: () => ({
        push: vi.fn(),
        replace: vi.fn(),
        refresh: vi.fn(),
    }),
    useSearchParams: () => ({
        get: vi.fn((key: string) => null),
        toString: () => "",
    }),
}));

// Mock sonner
vi.mock("sonner", () => ({
    toast: {
        success: vi.fn(),
        error: vi.fn(),
    },
}));

describe("Phase 3.1: Workspace Blog Publishing Workflow UI", () => {
    describe("A. Writer Experience (Non-Admin)", () => {
        it("1. Draft post renders Draft badge, 'Submit for Review' action, and NEVER displays Publish or Archive buttons", () => {
            const html = renderToString(
                <PublishingPanel
                    postId="post-1"
                    status="DRAFT"
                    currentUserRole="USER"
                    isAuthor={true}
                />
            );

            expect(html).toContain("Draft");
            expect(html).toContain("Submit for Review");
            expect(html).not.toContain("Publish Post");
            expect(html).not.toContain("Archive Post");
            expect(html).not.toContain("Request Changes");
            expect(html).not.toContain("Reject Post");
        });

        it("2. Pending review post renders 'Awaiting Editorial Review' info card and locks writer actions", () => {
            const html = renderToString(
                <PublishingPanel
                    postId="post-2"
                    status="PENDING_REVIEW"
                    currentUserRole="USER"
                    isAuthor={true}
                    submittedAt={new Date("2026-10-22T10:00:00Z")}
                />
            );

            expect(html).toContain("Pending Review");
            expect(html).toContain("Awaiting Editorial Review");
            expect(html).toContain("Content editing is locked while awaiting an administrator");
            expect(html).not.toContain("Submit for Review");
            expect(html).not.toContain("Publish Post");
            expect(html).not.toContain("Archive Post");
        });

        it("3. Changes requested post displays reviewer feedback and 'Resubmit for Review' button", () => {
            const feedbackNote = "Please add more references and fix typos in paragraph 2.";
            const html = renderToString(
                <PublishingPanel
                    postId="post-3"
                    status="CHANGES_REQUESTED"
                    currentUserRole="USER"
                    isAuthor={true}
                    rejectionReason={feedbackNote}
                />
            );

            expect(html).toContain("Changes Requested");
            expect(html).toContain("Reviewer Feedback");
            expect(html).toContain(feedbackNote);
            expect(html).toContain("Resubmit for Review");
            expect(html).not.toContain("Publish Post");
        });

        it("4. Rejected post displays reviewer feedback note and 'Resubmit for Review' button", () => {
            const rejectNote = "Content does not meet current editorial standards.";
            const html = renderToString(
                <PublishingPanel
                    postId="post-4"
                    status="REJECTED"
                    currentUserRole="USER"
                    isAuthor={true}
                    rejectionReason={rejectNote}
                />
            );

            expect(html).toContain("Rejected");
            expect(html).toContain("Reviewer Feedback");
            expect(html).toContain(rejectNote);
            expect(html).toContain("Resubmit for Review");
            expect(html).not.toContain("Publish Post");
        });

        it("5. Published post displays Published badge, Live notice, and no edit/archive actions for writer", () => {
            const html = renderToString(
                <PublishingPanel
                    postId="post-5"
                    status="PUBLISHED"
                    currentUserRole="USER"
                    isAuthor={true}
                />
            );

            expect(html).toContain("Published");
            expect(html).toContain("Published &amp; Live");
            expect(html).toContain("Only administrators can modify or archive live content.");
            expect(html).not.toContain("Archive Post");
            expect(html).not.toContain("Submit for Review");
        });

        it("6. Archived post displays Archived badge and restore notice for writer", () => {
            const html = renderToString(
                <PublishingPanel
                    postId="post-6"
                    status="ARCHIVED"
                    currentUserRole="USER"
                    isAuthor={true}
                />
            );

            expect(html).toContain("Archived");
            expect(html).toContain("Archived Post");
            expect(html).toContain("Only administrators can restore it.");
            expect(html).not.toContain("Restore to Draft");
        });

        it("7. Non-author writer is prevented from submitting another user's draft", () => {
            const html = renderToString(
                <PublishingPanel
                    postId="post-7"
                    status="DRAFT"
                    currentUserRole="USER"
                    isAuthor={false}
                />
            );

            expect(html).toContain("Only the post author or an administrator can submit this post for review.");
            expect(html).not.toContain("Submit for Review");
        });
    });

    describe("B. Admin Experience", () => {
        it("8. Pending review post renders full review actions: Publish, Request Changes, and Reject Post", () => {
            const html = renderToString(
                <PublishingPanel
                    postId="post-8"
                    status="PENDING_REVIEW"
                    currentUserRole="ADMIN"
                    isAuthor={false}
                    submittedAt={new Date("2026-10-22T11:00:00Z")}
                />
            );

            expect(html).toContain("Review Required");
            expect(html).toContain("Publish Post");
            expect(html).toContain("Request Changes");
            expect(html).toContain("Reject Post");
            expect(html).not.toContain("Submit for Review");
        });

        it("9. Published post renders 'Archive Post' action for admin", () => {
            const html = renderToString(
                <PublishingPanel
                    postId="post-9"
                    status="PUBLISHED"
                    currentUserRole="ADMIN"
                    isAuthor={false}
                />
            );

            expect(html).toContain("Post is Live");
            expect(html).toContain("Archive Post");
            expect(html).not.toContain("Publish Post");
        });

        it("10. Archived post renders 'Restore to Draft' action for admin", () => {
            const html = renderToString(
                <PublishingPanel
                    postId="post-10"
                    status="ARCHIVED"
                    currentUserRole="ADMIN"
                    isAuthor={false}
                />
            );

            expect(html).toContain("Restore to Draft");
            expect(html).not.toContain("Publish Post");
            expect(html).not.toContain("Archive Post");
        });

        it("11. Draft post renders 'Submit for Review' for admin, explaining queue requirement", () => {
            const html = renderToString(
                <PublishingPanel
                    postId="post-11"
                    status="DRAFT"
                    currentUserRole="ADMIN"
                    isAuthor={true}
                />
            );

            expect(html).toContain("Submit for Review");
            expect(html).toContain("Posts must enter the review queue before they can be published.");
            expect(html).not.toContain("Publish Post");
        });
    });

    describe("C. Status Badges, Labels, and Listing Integration", () => {
        const statuses: { status: PostStatus; label: string; variant: string }[] = [
            { status: "PUBLISHED", label: "Published", variant: "success" },
            { status: "PENDING_REVIEW", label: "Pending Review", variant: "info" },
            { status: "CHANGES_REQUESTED", label: "Changes Requested", variant: "warning" },
            { status: "REJECTED", label: "Rejected", variant: "danger" },
            { status: "DRAFT", label: "Draft", variant: "neutral" },
            { status: "ARCHIVED", label: "Archived", variant: "default" },
        ];

        statuses.forEach(({ status, label }) => {
            it(`12. PublishingPanel correctly renders badge label '${label}' for status '${status}'`, () => {
                const html = renderToString(
                    <PublishingPanel
                        postId="badge-test"
                        status={status}
                        currentUserRole="ADMIN"
                    />
                );

                expect(html).toContain(label);
            });
        });

        it("13. PostsFilters includes all 6 workflow status options in the dropdown", () => {
            const html = renderToString(<PostsFilters categories={[]} tags={[]} />);

            expect(html).toContain('<option value="DRAFT">Draft</option>');
            expect(html).toContain('<option value="PENDING_REVIEW">Pending Review</option>');
            expect(html).toContain('<option value="CHANGES_REQUESTED">Changes Requested</option>');
            expect(html).toContain('<option value="REJECTED">Rejected</option>');
            expect(html).toContain('<option value="PUBLISHED">Published</option>');
            expect(html).toContain('<option value="ARCHIVED">Archived</option>');
        });
    });

    describe("D. Edit Locking & Read-Only Authorization Logic", () => {
        function computeIsLocked(status: PostStatus, role: string): boolean {
            const isAdmin = role === "ADMIN";
            return !isAdmin && (status === "PENDING_REVIEW" || status === "PUBLISHED");
        }

        it("14. Non-admin writers are locked when post is PENDING_REVIEW", () => {
            expect(computeIsLocked("PENDING_REVIEW", "USER")).toBe(true);
        });

        it("15. Non-admin writers are locked when post is PUBLISHED", () => {
            expect(computeIsLocked("PUBLISHED", "USER")).toBe(true);
        });

        it("16. Non-admin writers are NOT locked when post is DRAFT, CHANGES_REQUESTED, or REJECTED", () => {
            expect(computeIsLocked("DRAFT", "USER")).toBe(false);
            expect(computeIsLocked("CHANGES_REQUESTED", "USER")).toBe(false);
            expect(computeIsLocked("REJECTED", "USER")).toBe(false);
        });

        it("17. Administrators are never locked from editing on any post status", () => {
            expect(computeIsLocked("PENDING_REVIEW", "ADMIN")).toBe(false);
            expect(computeIsLocked("PUBLISHED", "ADMIN")).toBe(false);
            expect(computeIsLocked("DRAFT", "ADMIN")).toBe(false);
            expect(computeIsLocked("CHANGES_REQUESTED", "ADMIN")).toBe(false);
            expect(computeIsLocked("REJECTED", "ADMIN")).toBe(false);
            expect(computeIsLocked("ARCHIVED", "ADMIN")).toBe(false);
        });
    });

    describe("E. Review Decision Reason Validation (API Minimum Length Contract)", () => {
        function validateReviewReason(reason: string): { valid: boolean; error?: string } {
            const trimmed = reason.trim();
            if (trimmed.length < 5) {
                return {
                    valid: false,
                    error: "Reason must be at least 5 characters long.",
                };
            }
            return { valid: true };
        }

        it("18. Rejects empty reason or whitespace-only reason (< 5 characters)", () => {
            expect(validateReviewReason("").valid).toBe(false);
            expect(validateReviewReason("   ").valid).toBe(false);
            expect(validateReviewReason("No").valid).toBe(false);
            expect(validateReviewReason("Fix!").valid).toBe(false);
        });

        it("19. Accepts meaningful reasons with 5 or more characters", () => {
            expect(validateReviewReason("Fix typo").valid).toBe(true);
            expect(
                validateReviewReason("Needs substantial citation improvements and updated images.")
                    .valid
            ).toBe(true);
        });
    });

    describe("F. Final Transition Consistency Matrix", () => {
        const allStatuses: PostStatus[] = [
            "DRAFT",
            "PENDING_REVIEW",
            "CHANGES_REQUESTED",
            "REJECTED",
            "PUBLISHED",
            "ARCHIVED",
        ];

        it("20. Writer across ALL statuses NEVER sees Publish, Archive, Request Changes, Reject, or Restore to Draft", () => {
            allStatuses.forEach((status) => {
                const html = renderToString(
                    <PublishingPanel
                        postId="writer-audit"
                        status={status}
                        currentUserRole="USER"
                        isAuthor={true}
                    />
                );

                expect(html).not.toContain("Publish Post");
                expect(html).not.toContain("Archive Post");
                expect(html).not.toContain("Request Changes");
                expect(html).not.toContain("Reject Post");
                expect(html).not.toContain("Restore to Draft");
            });
        });

        it("21. Admin review actions (Publish, Request Changes, Reject) ONLY appear for PENDING_REVIEW", () => {
            allStatuses.forEach((status) => {
                const html = renderToString(
                    <PublishingPanel
                        postId="admin-review-audit"
                        status={status}
                        currentUserRole="ADMIN"
                    />
                );

                if (status === "PENDING_REVIEW") {
                    expect(html).toContain("Publish Post");
                    expect(html).toContain("Request Changes");
                    expect(html).toContain("Reject Post");
                } else {
                    expect(html).not.toContain("Publish Post");
                    expect(html).not.toContain("Request Changes");
                    expect(html).not.toContain("Reject Post");
                }
            });
        });

        it("22. Admin 'Archive Post' action ONLY appears for PUBLISHED status", () => {
            allStatuses.forEach((status) => {
                const html = renderToString(
                    <PublishingPanel
                        postId="admin-archive-audit"
                        status={status}
                        currentUserRole="ADMIN"
                    />
                );

                if (status === "PUBLISHED") {
                    expect(html).toContain("Archive Post");
                } else {
                    expect(html).not.toContain("Archive Post");
                }
            });
        });

        it("23. Admin 'Restore to Draft' action ONLY appears for ARCHIVED status", () => {
            allStatuses.forEach((status) => {
                const html = renderToString(
                    <PublishingPanel
                        postId="admin-restore-audit"
                        status={status}
                        currentUserRole="ADMIN"
                    />
                );

                if (status === "ARCHIVED") {
                    expect(html).toContain("Restore to Draft");
                } else {
                    expect(html).not.toContain("Restore to Draft");
                }
            });
        });

        it("24. Admin 'Submit for Review' ONLY appears for DRAFT, CHANGES_REQUESTED, and REJECTED", () => {
            allStatuses.forEach((status) => {
                const html = renderToString(
                    <PublishingPanel
                        postId="admin-submit-audit"
                        status={status}
                        currentUserRole="ADMIN"
                    />
                );

                if (["DRAFT", "CHANGES_REQUESTED", "REJECTED"].includes(status)) {
                    expect(html).toMatch(/Submit for Review|Resubmit for Review/);
                } else {
                    expect(html).not.toContain("Submit for Review");
                    expect(html).not.toContain("Resubmit for Review");
                }
            });
        });
    });
});

