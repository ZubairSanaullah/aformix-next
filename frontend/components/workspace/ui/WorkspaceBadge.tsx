import { cn } from "@/lib/utils";

type WorkspaceBadgeVariant =
    | "default"
    | "neutral"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "primary";

interface WorkspaceBadgeProps {
    children: React.ReactNode;
    variant?: WorkspaceBadgeVariant;
    className?: string;
}

export default function WorkspaceBadge({
    children,
    variant = "default",
    className,
}: WorkspaceBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold leading-none",
                {
                    "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300":
                        variant === "default" || variant === "neutral",

                    "bg-green-50 text-green-700 dark:bg-green-950/50 dark:text-green-300":
                        variant === "success",

                    "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300":
                        variant === "warning",

                    "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300":
                        variant === "danger",

                    "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300":
                        variant === "info",

                    "bg-[var(--workspace-primary-soft)] text-[var(--workspace-primary)]":
                        variant === "primary",
                },
                className
            )}
        >
            <span
                className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    {
                        "bg-slate-400 dark:bg-slate-500":
                            variant === "default" || variant === "neutral",

                        "bg-green-500 dark:bg-green-400":
                            variant === "success",

                        "bg-amber-500 dark:bg-amber-400":
                            variant === "warning",

                        "bg-red-500 dark:bg-red-400":
                            variant === "danger",

                        "bg-sky-500 dark:bg-sky-400":
                            variant === "info",

                        "bg-[var(--workspace-primary)]":
                            variant === "primary",
                    }
                )}
            />

            {children}
        </span>
    );
}