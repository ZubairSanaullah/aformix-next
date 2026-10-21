import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import {
  AccessRestricted,
  WorkspacePageHeader,
} from "@/components/workspace/ui";
import ReviewsModerationClient, {
  SerializedReview,
} from "@/components/workspace/reviews/ReviewsModerationClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Product Reviews Moderation | Aformix Workspace",
  description: "Moderate and approve community reviews for NYMBO and other products.",
};

export default async function ReviewsPage() {
  // Admin-only page access, strictly enforced server-side
  try {
    await requireAdmin();
  } catch (error) {
    if (isAuthorizationError(error)) {
      if (error.status === 401) {
        redirect("/login");
      }
      return (
        <AccessRestricted
          title="Product Reviews"
          description="Moderate and manage community reviews for Aformix products."
          message="Administrator access is required to moderate product reviews."
        />
      );
    }
    throw error;
  }

  // Fetch reviews and aggregate counts directly from Prisma
  const [reviews, pendingCount, publishedCount, rejectedCount, totalCount] =
    await Promise.all([
      prisma.productReview.findMany({
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          productId: true,
          authorName: true,
          authorEmail: true,
          rating: true,
          title: true,
          content: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.productReview.count({ where: { status: "PENDING" } }),
      prisma.productReview.count({ where: { status: "PUBLISHED" } }),
      prisma.productReview.count({ where: { status: "REJECTED" } }),
      prisma.productReview.count(),
    ]);

  // Serialize Date objects for client component boundary
  const serializedReviews: SerializedReview[] = reviews.map((r) => ({
    id: r.id,
    productId: r.productId,
    authorName: r.authorName,
    authorEmail: r.authorEmail,
    rating: r.rating,
    title: r.title,
    content: r.content,
    status: r.status,
    createdAt: r.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <WorkspacePageHeader
        title="Product Reviews"
        description="Review, approve, or reject customer feedback for NYMBO and supported products before public display."
        breadcrumbs={[
          { label: "Workspace", href: "/workspace" },
          { label: "Product Reviews" },
        ]}
      />

      <ReviewsModerationClient
        initialReviews={serializedReviews}
        counts={{
          pending: pendingCount,
          published: publishedCount,
          rejected: rejectedCount,
          total: totalCount,
        }}
      />
    </div>
  );
}
