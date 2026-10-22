import { z } from "zod";

export const createReviewSchema = z.object({
  productId: z
    .string()
    .trim()
    .min(1, "Product ID is required")
    .default("nymbo"),
  rating: z.coerce
    .number()
    .int("Rating must be a whole number")
    .min(1, "Rating must be at least 1 star")
    .max(5, "Rating cannot exceed 5 stars"),
  title: z
    .string()
    .trim()
    .max(100, "Title cannot exceed 100 characters")
    .optional()
    .nullable()
    .or(z.literal(""))
    .transform((val) => (val && val.trim().length > 0 ? val.trim() : undefined)),
  content: z
    .string()
    .trim()
    .min(10, "Review must be at least 10 characters long")
    .max(1000, "Review cannot exceed 1,000 characters"),
  authorName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters")
    .optional()
    .nullable()
    .or(z.literal(""))
    .transform((val) => (val && val.trim().length > 0 ? val.trim() : undefined)),
});

export const updateReviewStatusSchema = z.object({
  status: z.enum(["PENDING", "PUBLISHED", "REJECTED", "ARCHIVED"]),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type UpdateReviewStatusInput = z.infer<typeof updateReviewStatusSchema>;
