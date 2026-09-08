"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface AutoRefreshProps {
    interval?: number;
}

export default function AutoRefresh({ interval = 60000 }: AutoRefreshProps) {
    const router = useRouter();
    const lastRefreshTimeRef = useRef<number>(Date.now());

    useEffect(() => {
        let intervalId: NodeJS.Timeout | null = null;

        const startTimer = () => {
            if (intervalId) clearInterval(intervalId);
            intervalId = setInterval(() => {
                if (typeof document !== "undefined" && document.visibilityState === "visible") {
                    lastRefreshTimeRef.current = Date.now();
                    router.refresh();
                }
            }, interval);
        };

        const stopTimer = () => {
            if (intervalId) {
                clearInterval(intervalId);
                intervalId = null;
            }
        };

        const handleVisibilityChange = () => {
            if (typeof document === "undefined") return;

            if (document.visibilityState === "visible") {
                const now = Date.now();
                // If the user was away longer than the interval, refresh immediately on return
                if (now - lastRefreshTimeRef.current >= interval) {
                    lastRefreshTimeRef.current = now;
                    router.refresh();
                }
                startTimer();
            } else {
                // Pause background refresh while the tab is hidden
                stopTimer();
            }
        };

        // Only start polling if the document is visible on mount
        if (typeof document !== "undefined" && document.visibilityState === "visible") {
            startTimer();
        }

        if (typeof document !== "undefined") {
            document.addEventListener("visibilitychange", handleVisibilityChange);
        }

        return () => {
            stopTimer();
            if (typeof document !== "undefined") {
                document.removeEventListener("visibilitychange", handleVisibilityChange);
            }
        };
    }, [router, interval]);

    return null; // This component doesn't render anything
}
