"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { WorkspaceAlert } from "@/components/workspace/ui";

interface DeleteLeadButtonProps {
    leadId: string;
    leadTitle: string;
}

export default function DeleteLeadButton({
    leadId,
    leadTitle,
}: DeleteLeadButtonProps) {
    const router = useRouter();

    const [open, setOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleDelete() {
        if (isDeleting) return;

        setIsDeleting(true);
        setError(null);

        try {
            const response = await fetch(
                `/api/crm/leads/${leadId}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(
                    data?.error ||
                    "Unable to delete this lead."
                );

                return;
            }

            toast.success("Lead deleted successfully.");

            setOpen(false);

            router.refresh();
        } catch (error) {
            console.error(
                "Lead deletion failed:",
                error
            );

            setError(
                "Something went wrong while deleting the lead."
            );
        } finally {
            setIsDeleting(false);
        }
    }

    function handleOpenChange(nextOpen: boolean) {
        setOpen(nextOpen);

        if (!nextOpen) {
            setError(null);
        }
    }

    return (
        <AlertDialog
            open={open}
            onOpenChange={handleOpenChange}
        >
            <AlertDialogTrigger asChild>
                <button
                    type="button"
                    aria-label={`Delete lead ${leadTitle}`}
                    title={`Delete lead ${leadTitle}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-[var(--workspace-surface)] px-3 py-2 text-xs font-medium text-red-600 transition-colors hover:border-red-300 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                    <Trash2 className="h-3.5 w-3.5" />
                </button>
            </AlertDialogTrigger>

            <AlertDialogContent className="rounded-xl border-[var(--workspace-border)] bg-[var(--workspace-surface)]">
                <AlertDialogHeader>
                    <AlertDialogTitle className="text-[var(--workspace-text)]">
                        Delete lead?
                    </AlertDialogTitle>

                    <AlertDialogDescription className="text-[var(--workspace-text-muted)]">
                        Are you sure you want to delete{" "}
                        <span className="font-medium text-[var(--workspace-text)]">
                            {leadTitle}
                        </span>
                        ? This will permanently remove the lead
                        from your CRM.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                {error && (
                    <WorkspaceAlert
                        variant="danger"
                        title="Unable to delete this lead"
                    >
                        {error}
                    </WorkspaceAlert>
                )}

                <AlertDialogFooter>
                    <AlertDialogCancel
                        disabled={isDeleting}
                        className="rounded-lg border-[var(--workspace-border)] bg-[var(--workspace-surface)] text-[var(--workspace-text)] hover:bg-[var(--workspace-background)]"
                    >
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        onClick={(event) => {
                            event.preventDefault();
                            handleDelete();
                        }}
                        disabled={isDeleting}
                        className="rounded-lg bg-red-600 text-white hover:bg-red-700 focus:ring-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isDeleting ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <Trash2 className="h-4 w-4" />
                                Delete Lead
                            </>
                        )}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
