"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    WorkspaceButton,
    WorkspaceInput,
    WorkspaceTextarea,
} from "@/components/workspace/ui";

import {
    categorySchema,
    type CategoryInput,
} from "@/lib/validations/category";

interface CategoryFormProps {
    mode: "create" | "edit";
    defaultValues?: Partial<CategoryInput>;
    onSubmit: (data: CategoryInput) => Promise<void>;
}

const EMPTY_VALUES: CategoryInput = {
    name: "",
    description: "",
};

export default function CategoryForm({
    mode,
    defaultValues,
    onSubmit,
}: CategoryFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<CategoryInput>({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            ...EMPTY_VALUES,
            ...defaultValues,
        },
    });

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-6 shadow-sm"
        >
            <div>
                <h2 className="text-xl font-semibold text-[var(--workspace-text)]">
                    {mode === "create"
                        ? "Create Category"
                        : "Edit Category"}
                </h2>

                <p className="mt-1 text-xs text-[var(--workspace-text-muted)]">
                    {mode === "create"
                        ? "Create a new category for your blog."
                        : "Update an existing category."}
                </p>
            </div>

            {/* Name */}
            <WorkspaceInput
                id="category-name"
                label="Name"
                placeholder="Category name..."
                error={errors.name?.message}
                {...register("name")}
            />

            {/* Description */}
            <WorkspaceTextarea
                id="category-description"
                label="Description"
                rows={4}
                placeholder="Optional description..."
                error={errors.description?.message}
                {...register("description")}
            />

            <WorkspaceButton
                type="submit"
                variant="primary"
                disabled={isSubmitting}
            >
                {isSubmitting
                    ? "Saving..."
                    : mode === "create"
                        ? "Create Category"
                        : "Update Category"}
            </WorkspaceButton>
        </form>
    );
}