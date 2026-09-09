import { ReactNode } from "react";

interface WorkspaceFormFieldProps {
    label?: string;
    htmlFor?: string;
    id?: string;
    description?: string;
    required?: boolean;
    error?: string;
    children: ReactNode;
}

export default function WorkspaceFormField({
    label,
    htmlFor,
    id,
    description,
    required,
    error,
    children,
}: WorkspaceFormFieldProps) {
    const fieldId = htmlFor ?? id;

    return (
        <div className="space-y-1.5">
            {label && (
                <div>
                    <label
                        htmlFor={fieldId}
                        className="text-xs font-medium text-[var(--workspace-text)]"
                    >
                        {label}

                        {required && (
                            <span className="ml-1 text-[var(--workspace-primary)]">
                                *
                            </span>
                        )}
                    </label>

                    {description && (
                        <p
                            id={fieldId ? `${fieldId}-description` : undefined}
                            className="mt-0.5 text-[11px] text-[var(--workspace-text-subtle)]"
                        >
                            {description}
                        </p>
                    )}
                </div>
            )}

            {children}

            {error && (
                <p
                    id={fieldId ? `${fieldId}-error` : undefined}
                    role="alert"
                    className="text-[11px] text-red-600"
                >
                    {error}
                </p>
            )}
        </div>
    );
}