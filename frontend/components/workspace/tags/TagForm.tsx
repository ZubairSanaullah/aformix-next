"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    WorkspaceButton,
    WorkspaceInput,
    WorkspaceTextarea,
} from "@/components/workspace/ui";

import {
    tagSchema,
    type TagInput,
} from "@/lib/validations/tag";

interface TagFormProps {
    mode: "create" | "edit";
    defaultValues?: Partial<TagInput>;
    onSubmit: (data: TagInput) => Promise<void>;
}

const EMPTY_VALUES: TagInput = {
    name: "",
    description: "",
};

export default function TagForm({
    mode,
    defaultValues,
    onSubmit,
}: TagFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<TagInput>({
        resolver: zodResolver(tagSchema),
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
                        ? "Create Tag"
                        : "Edit Tag"}
                </h2>

                <p className="mt-1 text-xs text-[var(--workspace-text-muted)]">
                    {mode === "create"
                        ? "Create a reusable tag for your blog."
                        : "Update an existing tag."}
                </p>
            </div>

            {/* Name */}
            <WorkspaceInput
                id="tag-name"
                label="Name"
                placeholder="Tag name..."
                error={errors.name?.message}
                {...register("name")}
            />

            {/* Description */}
            <WorkspaceTextarea
                id="tag-description"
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
                        ? "Create Tag"
                        : "Update Tag"}
            </WorkspaceButton>
        </form>
    );
}