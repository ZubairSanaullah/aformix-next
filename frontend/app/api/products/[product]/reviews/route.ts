import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { createReviewSchema } from "@/lib/validations/reviews";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { persistProductReviewEvent, processNotificationOutbox } from "@/lib/services/domain-events";


interface RouteParams {
  params: Promise<{
    product: string;
  }>;
}

const SUPPORTED_REVIEW_PRODUCTS = ["nymbo", "aforden"];
const REVIEW_SUBMISSIONS_CLOSED_PRODUCTS = new Set(["nymbo"]);

// GET /api/products/[product]/reviews
// Returns real published reviews, aggregates, and rating distributions.
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { product } = await params;
    const normalizedProduct = product.toLowerCase();

    // Validate product identifier against supported products
    if (!SUPPORTED_REVIEW_PRODUCTS.includes(normalizedProduct)) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    const { searchParams } = new URL(request.url);

    // Bounded pagination: 1 <= page <= 1000, 1 <= limit <= 50
    const page = Math.max(1, Math.min(1000, parseInt(searchParams.get("page") || "1", 10) || 1));
    const limit = Math.max(1, Math.min(50, parseInt(searchParams.get("limit") || "10", 10) || 10));
    const skip = (page - 1) * limit;

    const where = {
      productId: normalizedProduct,
      status: "PUBLISHED" as const,
    };

    const totalCount = await prisma.productReview.count({ where });

    if (totalCount === 0) {
      return NextResponse.json({
        averageRating: null,
        totalReviews: 0,
        distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        reviews: [],
        pagination: {
          page,
          limit,
          totalPages: 0,
          totalCount: 0,
        },
      });
    }

    const [aggregate, distributionGroups, reviews] = await Promise.all([
      prisma.productReview.aggregate({
        where,
        _avg: { rating: true },
        _count: { rating: true },
      }),
      prisma.productReview.groupBy({
        by: ["rating"],
        where,
        _count: { rating: true },
      }),
      prisma.productReview.findMany({
        where,
        select: {
          id: true,
          authorName: true,
          rating: true,
          title: true,
          content: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
    ]);

    const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const group of distributionGroups) {
      distribution[group.rating] = group._count.rating;
    }

    const rawAvg = aggregate._avg.rating ?? 0;
    const averageRating = Math.round(rawAvg * 10) / 10;

    return NextResponse.json(
      {
        averageRating,
        totalReviews: totalCount,
        distribution,
        reviews,
        pagination: {
          page,
          limit,
          totalPages: Math.ceil(totalCount / limit),
          totalCount,
        },
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=10, stale-while-revalidate=30",
        },
      }
    );
  } catch (error) {
    console.error("Error fetching product reviews:", error);
    return NextResponse.json(
      { error: "Failed to retrieve reviews." },
      { status: 500 }
    );
  }
}

// POST /api/products/[product]/reviews
// Submits a product review. In accordance with Phase 2A integrity requirements,
// all initial reviews default strictly to PENDING status for moderation.
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { product } = await params;
    const normalizedProduct = product.toLowerCase();

    // Validate product identifier against supported products
    if (!SUPPORTED_REVIEW_PRODUCTS.includes(normalizedProduct)) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    // Block new NYMBO submissions until the beta APK is released
    if (REVIEW_SUBMISSIONS_CLOSED_PRODUCTS.has(normalizedProduct)) {
      return NextResponse.json(
        { error: "Reviews open after the beta APK is released." },
        { status: 403 }
      );
    }

    const clientIp = getClientIp(request);

    // Rate limiting: max 5 review submissions per IP per 10 minutes
    const rateLimit = checkRateLimit(`review:${clientIp}:${normalizedProduct}`, 5, 10 * 60 * 1000);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          error: "Too many review attempts. Please wait before submitting again.",
          retryAfterSeconds: rateLimit.retryAfterSeconds,
        },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const parseResult = createReviewSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        {
          error: "Validation failed.",
          details: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { rating, title, content } = parseResult.data;

    // Check authentication
    const session = await auth();
    const isAuthenticated = Boolean(session?.user?.id);

    let userId: string | null = null;
    let authorName: string;
    let authorEmail: string | null = null;

    if (isAuthenticated && session?.user) {
      userId = session.user.id ?? null;
      authorName = session.user.name || "Aformix Community Member";
      authorEmail = session.user.email ?? null;

      // Duplicate prevention for authenticated users
      if (userId) {
        const existingReview = await prisma.productReview.findFirst({
          where: {
            productId: normalizedProduct,
            userId,
          },
        });

        if (existingReview) {
          return NextResponse.json(
            { error: "You have already submitted a review for this product." },
            { status: 409 }
          );
        }
      }
    } else {
      // Guest submission
      authorName = parseResult.data.authorName?.trim() || "Community Member";

      // Duplicate check for guest by IP within 24 hours
      const recentGuestReview = await prisma.productReview.findFirst({
        where: {
          productId: normalizedProduct,
          clientIp,
          createdAt: {
            gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
          },
        },
      });

      if (recentGuestReview) {
        return NextResponse.json(
          { error: "A review from your connection has already been submitted today. Please try again tomorrow." },
          { status: 409 }
        );
      }
    }

    // Phase 2A Integrity Rule: All new reviews strictly default to PENDING status.
    // Clients cannot assign their own publication status, ownership, or IP values.
    const status = "PENDING" as const;
    const userAgent = request.headers.get("user-agent") || null;

    const runTx = async (tx: any) => {
      const createdReview = await tx.productReview.create({
        data: {
          productId: normalizedProduct,
          userId,
          authorName,
          authorEmail,
          rating,
          title: title || null,
          content,
          status,
          clientIp,
          userAgent,
        },
        select: {
          id: true,
          productId: true,
          authorName: true,
          rating: true,
          title: true,
          content: true,
          status: true,
          createdAt: true,
        },
      });

      // Atomically persist in-app notifications and email outbox delivery records
      await persistProductReviewEvent(tx, {
        id: createdReview.id,
        productId: createdReview.productId,
        authorName: createdReview.authorName,
        rating: createdReview.rating,
        title: createdReview.title,
        content: createdReview.content,
        submittedAt: createdReview.createdAt,
      });

      return createdReview;
    };

    const newReview = typeof prisma.$transaction === "function"
      ? await prisma.$transaction(runTx)
      : await runTx(prisma);

    // Email delivery is asynchronous through outbox processor;
    // Trigger outbox processor in background without blocking customer response
    processNotificationOutbox({ batchSize: 5 }).catch((eventErr) => {
      console.error("[OUTBOX_TRIGGER_ASYNC_ERROR]", eventErr);
    });

    return NextResponse.json(
      {
        message: "Thank you! Your review has been submitted for moderation and will appear once approved.",
        review: newReview,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating product review:", error);
    return NextResponse.json(
      { error: "Internal server error while submitting review." },
      { status: 500 }
    );
  }
}
