"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    AlertTriangle,
    ArrowLeft,
    Clock,
    Lock,
    Save,
    XCircle,
} from "lucide-react";
import { toast } from "sonner";

import PostForm from "@/components/workspace/blog/PostForm";
import type { PostInput } from "@/lib/validations/post";

import WorkspaceButton from "@/components/workspace/ui/WorkspaceButton";
import WorkspacePageHeader from "@/components/workspace/ui/WorkspacePageHeader";
import WorkspacePageActions from "@/components/workspace/ui/WorkspacePageActions";

import RevisionHistoryPanel from "@/components/workspace/blog/RevisionHistoryPanel";
import PublishingPanel from "@/components/workspace/blog/PublishingPanel";
import SeoAnalyzerPanel from "@/components/workspace/blog/SeoAnalyzerPanel";
import { formatDate } from "@/utils/format-date";
import type { PostStatus } from "@prisma/client";

interface EditPostFormProps {
    post: {
        id: string;
        title: string;
        slug: string;
        excerpt: string | null;
        content: string;
        seoTitle: string | null;
        seoDescription: string | null;
        featuredImage: string | null;
        status: PostStatus;
        authorId?: string;
        rejectionReason?: string | null;
        submittedAt?: Date | string | null;
        reviewedAt?: Date | string | null;
        reviewerId?: string | null;

        category: {
            id: string;
            name: string;
        } | null;

        tags: {
            id: string;
            name: string;
        }[];
    };

    categories: {
        id: string;
        name: string;
    }[];

    tags: {
        id: string;
        name: string;
    }[];

    currentUser?: {
        id: string;
        role: "ADMIN" | "USER" | string;
    };
}

export default function EditPostForm({
    post,
    categories,
    tags,
    currentUser,
}: EditPostFormProps) {
    const router = useRouter();

    const [postState, setPostState] = useState({
        status: post.status,
        rejectionReason: post.rejectionReason ?? null,
        submittedAt: post.submittedAt ?? null,
        reviewedAt: post.reviewedAt ?? null,
    });

    const isAdmin = currentUser?.role === "ADMIN";
    const isAuthor = currentUser?.id ? post.authorId === currentUser.id : true;
    const isLocked =
        !isAdmin &&
        (postState.status === "PENDING_REVIEW" ||
            postState.status === "PUBLISHED");

    function handleStatusChange(newStatus: PostStatus, updatedPost?: any) {
        setPostState((prev) => ({
            status: newStatus,
            rejectionReason:
                updatedPost && "rejectionReason" in updatedPost
                    ? updatedPost.rejectionReason
                    : newStatus === "PENDING_REVIEW" ||
                      newStatus === "DRAFT" ||
                      newStatus === "PUBLISHED"
                    ? null
                    : prev.rejectionReason,
            submittedAt:
                updatedPost && "submittedAt" in updatedPost
                    ? updatedPost.submittedAt
                    : newStatus === "DRAFT"
                    ? null
                    : newStatus === "PENDING_REVIEW"
                    ? new Date()
                    : prev.submittedAt,
            reviewedAt:
                updatedPost && "reviewedAt" in updatedPost
                    ? updatedPost.reviewedAt
                    : prev.reviewedAt,
        }));
        router.refresh();
    }

    async function onSubmit(data: PostInput) {
        if (isLocked) {
            toast.error(
                postState.status === "PENDING_REVIEW"
                    ? "Posts pending review cannot be edited. Please wait for an admin review decision."
                    : "Published posts can only be edited by administrators."
            );
            return;
        }

        try {
            const response = await fetch(`/api/posts/${post.id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                toast.error(result.message || "Failed to update post.");
                return;
            }

            toast.success("Post updated successfully.");

            router.push("/workspace/blog");
            router.refresh();
        } catch (error) {
            console.error(error);

            toast.error("Something went wrong.");
        }
    }

    return (
        <div className="space-y-6">
            <WorkspacePageHeader
                title="Edit Post"
                description="Update, optimize, and manage your blog content."
                breadcrumbs={[
                    {
                        label: "Workspace",
                        href: "/workspace",
                    },
                    {
                        label: "Blog",
                        href: "/workspace/blog",
                    },
                    {
                        label: "Edit Post",
                    },
                ]}
                actions={
                    <WorkspacePageActions>
                        <WorkspaceButton
                            variant="outline"
                            size="sm"
                            onClick={() => router.push("/workspace/blog")}
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back to Blog
                        </WorkspaceButton>
                    </WorkspacePageActions>
                }
            />

            {/* Contextual Workflow Banners */}
            {postState.status === "PENDING_REVIEW" && (
                <div className="rounded-xl border border-sky-200/80 bg-sky-50/70 p-4 text-sky-900 shadow-xs dark:border-sky-900/50 dark:bg-sky-950/40 dark:text-sky-200">
                    <div className="flex items-start gap-3">
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
                        <div className="space-y-1 text-xs">
                            <p className="font-semibold text-sm">
                                Post Awaiting Editorial Review
                            </p>
                            <p className="text-sky-700 dark:text-sky-300">
                                This post has been submitted for admin review and is locked for editing while awaiting a decision.
                                {isAdmin && " As an administrator, you can review, publish, request changes, or reject this post in the publishing panel."}
                            </p>
                            {postState.submittedAt && (
                                <p className="text-[11px] text-sky-600/80 dark:text-sky-400/80 pt-0.5">
                                    Submitted {formatDate(new Date(postState.submittedAt))}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {postState.status === "CHANGES_REQUESTED" && postState.rejectionReason && (
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/80 p-4 text-amber-900 shadow-xs dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
                    <div className="flex items-start gap-3">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                        <div className="space-y-1.5 text-xs">
                            <p className="font-semibold text-sm">
                                Editorial Review: Changes Requested
                            </p>
                            <blockquote className="rounded-md border-l-2 border-amber-500 bg-amber-100/60 p-2 italic text-amber-900 dark:border-amber-500 dark:bg-amber-900/30 dark:text-amber-200">
                                &ldquo;{postState.rejectionReason}&rdquo;
                            </blockquote>
                            <p className="text-amber-700 dark:text-amber-300">
                                Please revise the post based on this feedback. When ready, click &ldquo;Resubmit for Review&rdquo; in the publishing panel.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {postState.status === "REJECTED" && postState.rejectionReason && (
                <div className="rounded-xl border border-red-200/80 bg-red-50/80 p-4 text-red-900 shadow-xs dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
                    <div className="flex items-start gap-3">
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                        <div className="space-y-1.5 text-xs">
                            <p className="font-semibold text-sm">
                                Post Rejected during Review
                            </p>
                            <blockquote className="rounded-md border-l-2 border-red-500 bg-red-100/60 p-2 italic text-red-900 dark:border-red-500 dark:bg-red-900/30 dark:text-red-200">
                                &ldquo;{postState.rejectionReason}&rdquo;
                            </blockquote>
                            <p className="text-red-700 dark:text-red-300">
                                You may significantly rework this draft and resubmit for editorial review when ready.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {!isAdmin && postState.status === "PUBLISHED" && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-4 text-slate-800 shadow-xs dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200">
                    <div className="flex items-start gap-3">
                        <Lock className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                        <div className="space-y-1 text-xs">
                            <p className="font-semibold text-sm">
                                Published Post (Read-Only)
                            </p>
                            <p className="text-slate-600 dark:text-slate-400">
                                This post is currently live on the blog. Only administrators can make direct modifications to published posts.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <PostForm
                mode="edit"
                postId={post.id}
                categories={categories}
                tags={tags}
                readOnly={isLocked}
                postStatus={postState.status}
                defaultValues={{
                    title: post.title,
                    excerpt: post.excerpt ?? "",
                    content: post.content,
                    categoryId: post.category?.id ?? "",
                    tagIds: post.tags.map((tag) => tag.id),
                    seoTitle: post.seoTitle ?? "",
                    seoDescription: post.seoDescription ?? "",
                    featuredImage: post.featuredImage ?? null,
                }}
                onSubmit={onSubmit}
                renderWrapper={(formElement, values) => (
                    <div className="space-y-6">
                        <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
                            <div className="min-w-0">{formElement}</div>

                            <aside className="min-w-0 space-y-4 xl:sticky xl:top-6 xl:self-start">
                                <PublishingPanel
                                    postId={post.id}
                                    status={postState.status}
                                    currentUserRole={currentUser?.role}
                                    isAuthor={isAuthor}
                                    rejectionReason={postState.rejectionReason}
                                    submittedAt={postState.submittedAt}
                                    reviewedAt={postState.reviewedAt}
                                    onStatusChange={handleStatusChange}
                                />

                                <SeoAnalyzerPanel
                                    title={values.title}
                                    seoTitle={values.seoTitle}
                                    seoDescription={values.seoDescription}
                                    content={values.content}
                                    slug={post.slug}
                                />

                                <RevisionHistoryPanel postId={post.id} />
                            </aside>
                        </div>
                    </div>
                )}
            />
        </div>
    );
}