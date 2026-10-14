"use client";

import { FormEvent, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Check, Loader2, User } from "lucide-react";

interface ProfileData {
    id: string;
    name: string;
    email: string;
    image: string;
    role: "USER" | "ADMIN";
}

const EMPTY_PROFILE: ProfileData = {
    id: "",
    name: "",
    email: "",
    image: "",
    role: "USER",
};

function getInitials(name: string, email: string): string {
    const source = name.trim() || email;
    const parts = source.trim().split(/\s+/).filter(Boolean);

    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function roleLabel(role: ProfileData["role"]): string {
    return role === "ADMIN" ? "Administrator" : "Member";
}

export default function ProfileSettings() {
    const router = useRouter();
    const { update } = useSession();

    const [profile, setProfile] = useState<ProfileData>(EMPTY_PROFILE);
    const [name, setName] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loadError, setLoadError] = useState(false);

    const loadProfile = useCallback(async () => {
        setIsLoading(true);
        setLoadError(false);

        try {
            const response = await fetch("/api/settings/profile", {
                method: "GET",
                cache: "no-store",
            });

            if (!response.ok) {
                throw new Error("Failed to load profile.");
            }

            const data = await response.json();

            const nextProfile: ProfileData = {
                id: data.id ?? "",
                name: data.name ?? "",
                email: data.email ?? "",
                image: data.image ?? "",
                role: data.role === "ADMIN" ? "ADMIN" : "USER",
            };

            setProfile(nextProfile);
            setName(nextProfile.name);
            setImageUrl(nextProfile.image);
        } catch (err) {
            console.error(err);
            setLoadError(true);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadProfile();
    }, [loadProfile]);

    function markDirty() {
        setSaved(false);
        setError(null);
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedImage = imageUrl.trim();

        if (trimmedName.length > 100) {
            setError("Name must be 100 characters or less.");
            return;
        }

        if (trimmedImage && !/^https?:\/\//i.test(trimmedImage)) {
            setError("Avatar URL must start with http:// or https://");
            return;
        }

        setIsSaving(true);
        setSaved(false);
        setError(null);

        try {
            const response = await fetch("/api/settings/profile", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: trimmedName,
                    image: trimmedImage,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Failed to update profile.",
                );
            }

            setProfile((current) => ({
                ...current,
                name: data.name ?? "",
                email: data.email ?? current.email,
                image: data.image ?? "",
                role: data.role === "ADMIN" ? "ADMIN" : "USER",
            }));

            setName(data.name ?? "");
            setImageUrl(data.image ?? "");
            setSaved(true);

            try {
                if (typeof update === "function") {
                    await update({
                        name: data.name ?? trimmedName,
                        image: data.image ?? (trimmedImage || null),
                    });
                }
            } catch (updateError) {
                console.warn("Failed to refresh Auth.js session:", updateError);
            }

            router.refresh();
        } catch (err) {
            console.error(err);

            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to update your profile.",
            );
        } finally {
            setIsSaving(false);
        }
    }

    const previewSrc = imageUrl.trim();
    const initials = getInitials(name, profile.email);

    if (isLoading) {
        return (
            <section className="rounded-[28px] border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
                <div className="border-b border-slate-200 px-6 py-6 sm:px-7">
                    <div className="flex items-start gap-4">
                        <div className="h-11 w-11 shrink-0 animate-pulse rounded-2xl bg-slate-100" />
                        <div className="space-y-2">
                            <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
                            <div className="h-3 w-56 animate-pulse rounded bg-slate-100" />
                        </div>
                    </div>
                </div>

                <div className="p-6 sm:p-7">
                    <div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-6">
                        <div className="h-16 w-16 shrink-0 animate-pulse rounded-2xl bg-slate-100" />
                        <div className="flex-1 space-y-2">
                            <div className="h-3 w-20 animate-pulse rounded bg-slate-100" />
                            <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="space-y-2">
                                <div className="h-3 w-16 animate-pulse rounded bg-slate-100" />
                                <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
                            </div>
                        ))}
                    </div>

                    <div className="mt-7 flex justify-end border-t border-slate-100 pt-5">
                        <div className="h-10 w-32 animate-pulse rounded-xl bg-slate-100" />
                    </div>
                </div>
            </section>
        );
    }

    if (loadError) {
        return (
            <section className="rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
                <p className="text-sm font-medium text-slate-900">
                    Something went wrong.
                </p>
                <p className="mt-1 text-sm text-slate-500">
                    We couldn&apos;t load your profile.
                </p>
                <button
                    type="button"
                    onClick={loadProfile}
                    className="mt-4 inline-flex h-9 items-center justify-center rounded-xl border border-[var(--workspace-border)] px-4 text-sm font-medium text-[var(--workspace-text)] transition hover:border-[var(--workspace-primary)] hover:text-[var(--workspace-primary)]"
                >
                    Try again
                </button>
            </section>
        );
    }

    return (
        <section className="rounded-[28px] border border-[var(--workspace-border)] bg-[var(--workspace-surface)] shadow-[var(--workspace-shadow-sm)]">
            <div className="border-b border-[var(--workspace-border)] px-6 py-6 sm:px-7">
                <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--workspace-primary-soft)] text-[var(--workspace-primary)]">
                        <User size={20} />
                    </div>

                    <div>
                        <h2 className="text-base font-semibold text-[var(--workspace-text)]">
                            Profile
                        </h2>

                        <p className="mt-1 text-sm leading-6 text-[var(--workspace-text-muted)]">
                            Manage your personal workspace identity.
                        </p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-7">
                {error && (
                    <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {saved && (
                    <div className="mb-5 flex items-center gap-2 rounded-xl border border-[var(--workspace-primary-subtle)] bg-[var(--workspace-primary-softer)] px-4 py-3 text-sm text-[var(--workspace-primary)]">
                        <Check size={16} />
                        Profile updated successfully.
                    </div>
                )}

                <div className="mb-6 flex items-center gap-4 border-b border-[var(--workspace-border)] pb-6">
                    {previewSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={previewSrc}
                            alt="Avatar preview"
                            className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-1 ring-[var(--workspace-border)]"
                            onError={(event) => {
                                (event.target as HTMLImageElement).style.display = "none";
                            }}
                        />
                    ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--workspace-primary-soft)] text-lg font-semibold text-[var(--workspace-primary)]">
                            {initials}
                        </div>
                    )}

                    <div className="min-w-0 flex-1">
                        <label
                            htmlFor="settings-avatar-url"
                            className="mb-2 block text-sm font-medium text-[var(--workspace-text-secondary)]"
                        >
                            Avatar URL
                        </label>

                        <input
                            id="settings-avatar-url"
                            type="url"
                            value={imageUrl}
                            disabled={isLoading || isSaving}
                            onChange={(event) => {
                                setImageUrl(event.target.value);
                                markDirty();
                            }}
                            placeholder="https://example.com/avatar.jpg"
                            maxLength={2048}
                            className="h-11 w-full rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-3.5 text-sm text-[var(--workspace-text)] outline-none transition placeholder:text-[var(--workspace-text-subtle)] focus:border-[var(--workspace-primary)] focus:ring-2 focus:ring-[var(--workspace-primary-soft)] disabled:cursor-not-allowed disabled:bg-[var(--workspace-surface-elevated)]"
                        />

                        <p className="mt-1.5 text-xs text-[var(--workspace-text-subtle)]">
                            JPG/PNG link, square images recommended.
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label
                            htmlFor="settings-name"
                            className="mb-2 block text-sm font-medium text-[var(--workspace-text-secondary)]"
                        >
                            Full name
                        </label>

                        <input
                            id="settings-name"
                            type="text"
                            value={name}
                            disabled={isLoading || isSaving}
                            maxLength={100}
                            onChange={(event) => {
                                setName(event.target.value);
                                markDirty();
                            }}
                            placeholder="Your name"
                            className="h-11 w-full rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-3.5 text-sm text-[var(--workspace-text)] outline-none transition placeholder:text-[var(--workspace-text-subtle)] focus:border-[var(--workspace-primary)] focus:ring-2 focus:ring-[var(--workspace-primary-soft)] disabled:cursor-not-allowed disabled:bg-[var(--workspace-surface-elevated)]"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="settings-email"
                            className="mb-2 block text-sm font-medium text-[var(--workspace-text-secondary)]"
                        >
                            Email address
                        </label>

                        <input
                            id="settings-email"
                            type="email"
                            value={profile.email}
                            disabled
                            className="h-11 w-full rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface-elevated)] px-3.5 text-sm text-[var(--workspace-text-muted)] outline-none disabled:cursor-not-allowed"
                        />

                        <p className="mt-2 text-xs text-[var(--workspace-text-subtle)]">
                            Email changes are not available here.
                        </p>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[var(--workspace-text-secondary)]">
                            Role
                        </label>

                        <div className="flex h-11 w-full items-center rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface-elevated)] px-3.5 text-sm font-medium text-[var(--workspace-text)]">
                            {roleLabel(profile.role)}
                        </div>
                    </div>
                </div>

                <div className="mt-7 flex justify-end border-t border-[var(--workspace-border)] pt-5">
                    <button
                        type="submit"
                        disabled={isLoading || isSaving}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[var(--workspace-primary)] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--workspace-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--workspace-primary-subtle)] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSaving ? (
                            <>
                                <Loader2 size={15} className="animate-spin" />
                                Saving...
                            </>
                        ) : (
                            "Save changes"
                        )}
                    </button>
                </div>
            </form>
        </section>
    );
}