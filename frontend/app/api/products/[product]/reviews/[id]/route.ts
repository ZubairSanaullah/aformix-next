import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { updateReviewStatusSchema } from "@/lib/validations/reviews";

interface RouteParams {
  params: Promise<{
    product: string;
    id: string;
  }>;
}

const SUPPORTED_REVIEW_PRODUCTS = ["nymbo", "aforden"];

// PATCH /api/products/[product]/reviews/[id]
// Allows authorized administrators to moderate review status (PUBLISHED, REJECTED, etc.)
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();

    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized. Admin role required for review moderation." },
        { status: 403 }
      );
    }

    const { product, id } = await params;
    const normalizedProduct = product.toLowerCase();

    if (!SUPPORTED_REVIEW_PRODUCTS.includes(normalizedProduct)) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const parseResult = updateReviewStatusSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        {
          error: "Validation failed.",
          details: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const review = await prisma.productReview.findUnique({
      where: { id },
    });

    // Ensure review ID and product ID are consistently scoped
    if (!review || review.productId !== normalizedProduct) {
      return NextResponse.json({ error: "Review not found." }, { status: 404 });
    }

    const updated = await prisma.productReview.update({
      where: { id },
      data: { status: parseResult.data.status },
      select: {
        id: true,
        productId: true,
        authorName: true,
        rating: true,
        status: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({
      message: `Review status updated to ${parseResult.data.status}.`,
      review: updated,
    });
  } catch (error) {
    console.error("Error updating review:", error);
    return NextResponse.json(
      { error: "Failed to update review status." },
      { status: 500 }
    );
  }
}

// DELETE /api/products/[product]/reviews/[id]
// Allows authorized administrators to delete a review
export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();

    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized. Admin role required." },
        { status: 403 }
      );
    }

    const { product, id } = await params;
    const normalizedProduct = product.toLowerCase();

    if (!SUPPORTED_REVIEW_PRODUCTS.includes(normalizedProduct)) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const review = await prisma.productReview.findUnique({
      where: { id },
    });

    // Ensure review ID and product ID are consistently scoped
    if (!review || review.productId !== normalizedProduct) {
      return NextResponse.json({ error: "Review not found." }, { status: 404 });
    }

    await prisma.productReview.delete({
      where: { id },
    });

    return NextResponse.json({
      message: "Review deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting review:", error);
    return NextResponse.json(
      { error: "Failed to delete review." },
      { status: 500 }
    );
  }
}
