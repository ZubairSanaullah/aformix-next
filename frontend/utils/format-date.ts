
export type DateFormatPreference = "DD/MM/YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";
export type TimeFormatPreference = "12H" | "24H";

export interface DateTimePreferences {
    dateFormat: DateFormatPreference;
    timeFormat: TimeFormatPreference;
    timezone?: string;
}

export const DATE_FORMAT_STORAGE_KEY = "aformix:dateFormat";
export const TIME_FORMAT_STORAGE_KEY = "aformix:timeFormat";
export const TIMEZONE_STORAGE_KEY = "aformix:timezone";

export const DEFAULT_DATE_FORMAT: DateFormatPreference = "DD/MM/YYYY";
export const DEFAULT_TIME_FORMAT: TimeFormatPreference = "12H";

/**
 * Retrieve user date/time preferences from localStorage, falling back to defaults.
 */
export function getUserDateTimePreferences(): DateTimePreferences {
    if (typeof window === "undefined") {
        return {
            dateFormat: DEFAULT_DATE_FORMAT,
            timeFormat: DEFAULT_TIME_FORMAT,
        };
    }

    try {
        const storedDateFormat = localStorage.getItem(DATE_FORMAT_STORAGE_KEY) as DateFormatPreference | null;
        const storedTimeFormat = localStorage.getItem(TIME_FORMAT_STORAGE_KEY) as TimeFormatPreference | null;
        const storedTimezone = localStorage.getItem(TIMEZONE_STORAGE_KEY) || undefined;

        return {
            dateFormat: storedDateFormat || DEFAULT_DATE_FORMAT,
            timeFormat: storedTimeFormat || DEFAULT_TIME_FORMAT,
            timezone: storedTimezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
        };
    } catch {
        return {
            dateFormat: DEFAULT_DATE_FORMAT,
            timeFormat: DEFAULT_TIME_FORMAT,
        };
    }
}

/**
 * Store user date/time preferences and notify listeners.
 */
export function setUserDateTimePreferences(preferences: Partial<DateTimePreferences>): void {
    if (typeof window === "undefined") return;

    try {
        if (preferences.dateFormat) {
            localStorage.setItem(DATE_FORMAT_STORAGE_KEY, preferences.dateFormat);
        }
        if (preferences.timeFormat) {
            localStorage.setItem(TIME_FORMAT_STORAGE_KEY, preferences.timeFormat);
        }
        if (preferences.timezone) {
            localStorage.setItem(TIMEZONE_STORAGE_KEY, preferences.timezone);
        }

        window.dispatchEvent(
            new CustomEvent("aformix:datetime-preferences-changed", { detail: preferences })
        );
    } catch {
        // ignore localStorage limitations
    }
}


export interface FormatDateOptions {
    format?: DateFormatPreference;
    style?: "short" | "numeric" | "medium" | "long";
    timezone?: string;
}

/**
 * Format a Date or date string according to user preferences or browser defaults.
 */
export function formatDate(
    value: Date | string | number | null | undefined,
    options?: FormatDateOptions,
): string {
    if (!value) return "—";

    const date = typeof value === "string" || typeof value === "number" ? new Date(value) : value;
    if (isNaN(date.getTime())) return "—";

    const prefs = getUserDateTimePreferences();
    const dateFormat = options?.format || prefs.dateFormat || DEFAULT_DATE_FORMAT;
    const timezone = options?.timezone || prefs.timezone;
    const style = options?.style || "short";

    if (style === "numeric" || dateFormat === "YYYY-MM-DD") {
        if (dateFormat === "YYYY-MM-DD") {
            return new Intl.DateTimeFormat("sv-SE", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                timeZone: timezone,
            }).format(date);
        }

        const locale = dateFormat === "MM/DD/YYYY" ? "en-US" : "en-GB";
        return new Intl.DateTimeFormat(locale, {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            timeZone: timezone,
        }).format(date);
    }

    const locale = dateFormat === "MM/DD/YYYY" ? "en-US" : "en-GB";
    return new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: style === "long" ? "long" : "short",
        day: "numeric",
        timeZone: timezone,
    }).format(date);
}

export interface FormatTimeOptions {
    format?: TimeFormatPreference;
    timezone?: string;
}

/**
 * Format a time according to user preferences (12H vs 24H) and timezone.
 */
export function formatTime(
    value: Date | string | number | null | undefined,
    options?: FormatTimeOptions,
): string {
    if (!value) return "—";

    const date = typeof value === "string" || typeof value === "number" ? new Date(value) : value;
    if (isNaN(date.getTime())) return "—";

    const prefs = getUserDateTimePreferences();
    const timeFormat = options?.format || prefs.timeFormat || DEFAULT_TIME_FORMAT;
    const timezone = options?.timezone || prefs.timezone;
    const is12H = timeFormat !== "24H";

    return new Intl.DateTimeFormat("en-US", {
        hour: is12H ? "numeric" : "2-digit",
        minute: "2-digit",
        hour12: is12H,
        timeZone: timezone,
    }).format(date);
}

export interface FormatDateTimeOptions {
    dateFormat?: DateFormatPreference;
    timeFormat?: TimeFormatPreference;
    dateStyle?: "short" | "numeric" | "medium" | "long";
    timezone?: string;
    separator?: string;
}

/**
 * Format both date and time into a single combined string.
 */
export function formatDateTime(
    value: Date | string | number | null | undefined,
    options?: FormatDateTimeOptions,
): string {
    if (!value) return "—";

    const formattedDate = formatDate(value, {
        format: options?.dateFormat,
        style: options?.dateStyle,
        timezone: options?.timezone,
    });

    const formattedTime = formatTime(value, {
        format: options?.timeFormat,
        timezone: options?.timezone,
    });

    if (formattedDate === "—") return "—";
    if (formattedTime === "—") return formattedDate;

    const sep = options?.separator ?? ", ";
    return `${formattedDate}${sep}${formattedTime}`;
}