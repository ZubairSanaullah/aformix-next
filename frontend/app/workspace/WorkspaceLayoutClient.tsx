"use client";

import { ReactNode, useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

import Header from "@/components/workspace/Header";
import Sidebar from "@/components/workspace/Sidebar";
import { useTheme } from "@/contexts/ThemeContext";
import PostHogIdentify from "@/lib/analytics/PostHogIdentify";
import { setUserDateTimePreferences } from "@/utils/format-date";

interface WorkspaceUser {
    id: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role: string;
}

interface WorkspaceLayoutClientProps {
    children: ReactNode;
    user: WorkspaceUser;
}

const SIDEBAR_STORAGE_KEY = "aformix:sidebar-collapsed";

export default function WorkspaceLayoutClient({
    children,
    user: initialUser,
}: WorkspaceLayoutClientProps) {
    const { setTheme } = useTheme();
    const { data: session } = useSession();
    const user: WorkspaceUser = {
        ...initialUser,
        name: session?.user?.name ?? initialUser.name,
        image: session?.user?.image ?? initialUser.image,
    };

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    // 1) Instant paint from localStorage (avoids a layout flash before
    //    the DB round trip resolves). 2) Reconcile against UserSettings,
    //    which is authoritative for logged-in users (sidebar, datetime, theme).
    useEffect(() => {
        let active = true;

        const savedState = localStorage.getItem(SIDEBAR_STORAGE_KEY);

        if (savedState !== null) {
            queueMicrotask(() => {
                if (active) {
                    setIsSidebarCollapsed(savedState === "true");
                }
            });
        }

        fetch("/api/settings", { cache: "no-store" })
            .then((response) => (response.ok ? response.json() : null))
            .then((data) => {
                if (!active) return;

                if (data?.settings) {
                    setUserDateTimePreferences({
                        dateFormat: data.settings.dateFormat,
                        timeFormat: data.settings.timeFormat,
                        timezone: data.settings.timezone,
                    });

                    const dbTheme = data.settings.theme;
                    if (
                        dbTheme === "LIGHT" ||
                        dbTheme === "DARK" ||
                        dbTheme === "SYSTEM"
                    ) {
                        setTheme(
                            dbTheme.toLowerCase() as "light" | "dark" | "system"
                        );
                    }
                }

                const dbValue = data?.settings?.sidebarCollapsed;

                if (typeof dbValue === "boolean") {
                    setIsSidebarCollapsed(dbValue);
                    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(dbValue));
                }
            })
            .catch((error) => {
                console.error("Failed to load settings preferences:", error);
            });

        return () => {
            active = false;
        };
    }, [setTheme]);

    useEffect(() => {
        localStorage.setItem(
            SIDEBAR_STORAGE_KEY,
            String(isSidebarCollapsed),
        );
    }, [isSidebarCollapsed]);

    const toggleSidebar = useCallback(() => {
        setIsSidebarCollapsed((previous) => {
            const next = !previous;

            // Persist to UserSettings so the Settings page toggle and the
            // live sidebar stay backed by the same source of truth.
            fetch("/api/settings", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ sidebarCollapsed: next }),
            }).catch((error) => {
                console.error("Failed to persist sidebar preference:", error);
            });

            return next;
        });
    }, []);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement | null;

            if (
                target?.tagName === "INPUT" ||
                target?.tagName === "TEXTAREA" ||
                target?.isContentEditable
            ) {
                return;
            }

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "b"
            ) {
                event.preventDefault();
                toggleSidebar();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [toggleSidebar]);

    return (
        <div className="flex min-h-screen min-w-0 flex-1 bg-[var(--workspace-background)]">
            {/* Skip to main content link for keyboard users (WCAG 2.4.1) */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--workspace-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
            >
                Skip to main content
            </a>

            {/* Identify the authenticated user in PostHog — uses stable internal ID only */}
            <PostHogIdentify userId={user.id} role={user.role} />

            <Sidebar
                isOpen={isSidebarOpen}
                isCollapsed={isSidebarCollapsed}
                onClose={() => setIsSidebarOpen(false)}
                user={user}
            />

            <div className="flex min-w-0 flex-1 flex-col">
                <Header
                    onMenuClick={() => setIsSidebarOpen(true)}
                    isSidebarCollapsed={isSidebarCollapsed}
                    onToggleSidebar={toggleSidebar}
                    user={user}
                />

                <main
                    id="main-content"
                    className="
                        relative
                        flex-1
                        overflow-x-hidden
                        bg-[var(--workspace-background)]
                        px-4
                        py-6
                        sm:px-6
                        lg:px-8
                    "
                >
                    <div
                        aria-hidden="true"
                        className="
                            pointer-events-none
                            fixed
                            inset-x-0
                            top-0
                            z-0
                            h-64
                            bg-[radial-gradient(circle_at_50%_-20%,rgba(49,185,143,0.06),transparent_65%)]
                        "
                    />

                    <div className="relative z-10">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}