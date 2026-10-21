import { NextRequest, NextResponse } from "next/server";

interface RouteParams {
  params: Promise<{
    product: string;
  }>;
}

const SUPPORTED_DOWNLOAD_PRODUCTS = ["nymbo"];

// GET /api/products/[product]/download
// Public APK download endpoint. Safely blocks serving unverified development builds.
export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    const { product } = await params;
    const normalizedProduct = product.toLowerCase();

    // Prevent unsupported product slugs from accessing an artifact
    if (!SUPPORTED_DOWNLOAD_PRODUCTS.includes(normalizedProduct)) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    // Phase 2A Safety Check:
    // Only approved, signed standalone release artifacts are permitted for public distribution.
    // The workspace currently contains an internal Expo development-client APK (debug runtime,
    // Metro-dependent, 259MB), which must not be distributed to consumers.
    // Return HTTP 503 until an official signed production release artifact is configured.
    return NextResponse.json(
      {
        error:
          "Public Android APK download is currently unavailable. The official production release build is scheduled for release on Wednesday, 28 October 2026.",
        status: "coming_soon",
        releaseDate: "2026-10-28",
      },
      {
        status: 503,
        headers: {
          "Retry-After": "86400",
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Error in download endpoint:", error);
    return NextResponse.json(
      { error: "Service temporarily unavailable." },
      { status: 500 }
    );
  }
}
