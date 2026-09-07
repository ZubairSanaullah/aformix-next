"use client";

import { useEffect, useState } from "react";
import {
    DateTimePreferences,
    getUserDateTimePreferences,
} from "@/utils/format-date";

/**
 * React hook that reactively provides active user date/time preferences.
 */
export function useDateTimePreferences(): DateTimePreferences {
    const [preferences, setPreferences] = useState<DateTimePreferences>(getUserDateTimePreferences);

    useEffect(() => {
        const handler = () => {
            setPreferences(getUserDateTimePreferences());
        };

        window.addEventListener("aformix:datetime-preferences-changed", handler);
        window.addEventListener("storage", handler);

        return () => {
            window.removeEventListener("aformix:datetime-preferences-changed", handler);
            window.removeEventListener("storage", handler);
        };
    }, []);

    return preferences;
}
