"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import {
  Bell,
  CheckCheck,
  CheckCircle2,
  FileText,
  Star,
  Info,
  ExternalLink,
  RotateCw,
  AlertCircle,
  Loader2,
} from "lucide-react";

import { cn } from "@/lib/utils";

export interface NotificationItem {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  link?: string | null;
  read: boolean;
  readAt?: string | null;
  metadata?: unknown;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationDropdownProps {
  initialUnreadCount?: number;
  initialNotifications?: NotificationItem[];
  initialOpen?: boolean;
  countSequencer?: NotificationCountSequencer;
  className?: string;
}

/**
 * Manages request versioning and in-flight deduplication for unread count queries.
 * Prevents race conditions where a stale count response arriving after a read mutation
 * (such as "Mark all as read" or single read) could overwrite the newer count.
 */
export class NotificationCountSequencer {
  private version = 0;
  private activeVersion: number | null = null;

  startRequest(): { shouldFetch: boolean; version: number } {
    if (this.activeVersion !== null) {
      return { shouldFetch: false, version: this.version };
    }
    this.version += 1;
    this.activeVersion = this.version;
    return { shouldFetch: true, version: this.version };
  }

  isCurrent(version: number): boolean {
    return this.version === version;
  }

  completeRequest(version: number): void {
    if (this.activeVersion === version) {
      this.activeVersion = null;
    }
  }

  invalidate(): void {
    this.version += 1;
    this.activeVersion = null;
  }

  getVersion(): number {
    return this.version;
  }

  isBusy(): boolean {
    return this.activeVersion !== null;
  }
}

/**
 * Validates and normalizes internal navigation paths.
 * Enforces that internal links must start with '/' to avoid open redirects.
 * Rejects protocol-relative paths ('//') and any path containing a backslash ('\').
 */
export function isValidInternalPath(path: unknown): path is string {
  if (typeof path !== "string") return false;
  const trimmed = path.trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith("/") &&
    !trimmed.startsWith("//") &&
    !trimmed.includes("\\")
  );
}

export function formatNotificationTime(
  dateInput: string | Date | null | undefined
): string {
  if (!dateInput) return "";
  try {
    const date =
      typeof dateInput === "string" ? new Date(dateInput) : dateInput;
    if (isNaN(date.getTime())) return "";
    return formatDistanceToNow(date, { addSuffix: true });
  } catch {
    return "";
  }
}

function getNotificationIcon(type: string) {
  switch (type) {
    case "BLOG_SUBMISSION":
      return FileText;
    case "BLOG_DECISION":
      return CheckCircle2;
    case "PRODUCT_REVIEW_PENDING":
      return Star;
    case "SYSTEM":
      return Info;
    default:
      return Bell;
  }
}

function getNotificationIconStyles(type: string, read: boolean) {
  if (read) {
    return "text-[var(--workspace-text-subtle)] bg-[var(--workspace-background)]";
  }
  switch (type) {
    case "BLOG_SUBMISSION":
      return "text-sky-600 bg-sky-50 dark:text-sky-400 dark:bg-sky-950/50";
    case "BLOG_DECISION":
      return "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/50";
    case "PRODUCT_REVIEW_PENDING":
      return "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/50";
    case "SYSTEM":
      return "text-[var(--workspace-primary)] bg-[var(--workspace-primary-soft)]";
    default:
      return "text-[var(--workspace-primary)] bg-[var(--workspace-primary-soft)]";
  }
}

export default function NotificationDropdown({
  initialUnreadCount = 0,
  initialNotifications,
  initialOpen = false,
  countSequencer,
  className,
}: NotificationDropdownProps) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(initialOpen);
  const [unreadCount, setUnreadCount] = useState<number>(initialUnreadCount);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initialNotifications || []
  );
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [isMarkingAll, setIsMarkingAll] = useState(false);
  const [markingReadIds, setMarkingReadIds] = useState<Set<string>>(
    new Set()
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const bellButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusFetchRef = useRef<number>(0);
  const countSequencerRef = useRef<NotificationCountSequencer>(
    countSequencer || new NotificationCountSequencer()
  );
  const isFetchingListRef = useRef<boolean>(false);

  // Sync initial props if provided
  useEffect(() => {
    if (initialUnreadCount !== undefined) {
      setUnreadCount(initialUnreadCount);
    }
  }, [initialUnreadCount]);

  useEffect(() => {
    if (initialNotifications !== undefined) {
      setNotifications(initialNotifications);
    }
  }, [initialNotifications]);

  const handleAuthExpiry = useCallback(() => {
    countSequencerRef.current.invalidate();
    setUnreadCount(0);
    setNotifications([]);
  }, []);

  // Fetch unread count from /api/notifications/unread-count
  const fetchUnreadCount = useCallback(async () => {
    const { shouldFetch, version } = countSequencerRef.current.startRequest();
    if (!shouldFetch) return;
    lastFocusFetchRef.current = Date.now();

    try {
      const res = await fetch("/api/notifications/unread-count", {
        cache: "no-store",
      });

      if (res.status === 401) {
        handleAuthExpiry();
        return;
      }

      if (res.ok) {
        const data = await res.json();
        // Invalidate stale count response if a read mutation or newer fetch occurred
        if (!countSequencerRef.current.isCurrent(version)) {
          return;
        }
        if (typeof data?.count === "number") {
          setUnreadCount(Math.max(0, data.count));
        }
      }
    } catch {
      // Non-blocking catch for background lifecycle fetch
    } finally {
      countSequencerRef.current.completeRequest(version);
    }
  }, [handleAuthExpiry]);

  // Initial fetch on mount
  useEffect(() => {
    fetchUnreadCount();
  }, [fetchUnreadCount]);

  // Fetch unread count on window focus (throttled to minimum 15s interval)
  useEffect(() => {
    const handleFocus = () => {
      const now = Date.now();
      if (now - lastFocusFetchRef.current > 15000) {
        fetchUnreadCount();
      }
    };

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [fetchUnreadCount]);

  // Fetch notifications list when opening dropdown
  const fetchNotifications = useCallback(async () => {
    if (isFetchingListRef.current) return;
    isFetchingListRef.current = true;
    setIsLoadingList(true);
    setListError(null);

    try {
      const res = await fetch("/api/notifications?limit=20", {
        cache: "no-store",
      });

      if (res.status === 401) {
        handleAuthExpiry();
        return;
      }

      if (!res.ok) {
        const errJson = await res.json().catch(() => null);
        throw new Error(errJson?.error || "Failed to load notifications.");
      }

      const data = await res.json();
      if (Array.isArray(data?.notifications)) {
        setNotifications(data.notifications);
      } else {
        setNotifications([]);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to load notifications.";
      setListError(msg);
    } finally {
      setIsLoadingList(false);
      isFetchingListRef.current = false;
    }
  }, [handleAuthExpiry]);

  // Open/Close toggle
  const toggleDropdown = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        fetchNotifications();
      }
      return next;
    });
  }, [fetchNotifications]);

  // Close on Escape and return focus
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        bellButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Mark single notification as read and navigate if destination path exists
  const handleNotificationClick = async (notification: NotificationItem) => {
    if (markingReadIds.has(notification.id)) {
      return;
    }

    if (!notification.read) {
      setMarkingReadIds((prev) => new Set(prev).add(notification.id));

      // Invalidate any in-flight count request so it cannot overwrite the decremented count
      countSequencerRef.current.invalidate();

      // Optimistic update
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notification.id ? { ...n, read: true } : n
        )
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));

      try {
        const res = await fetch(
          `/api/notifications/${encodeURIComponent(notification.id)}`,
          {
            method: "PATCH",
          }
        );

        if (res.status === 401) {
          handleAuthExpiry();
          return;
        }

        if (!res.ok) {
          // Invalidate again on rollback so fresh counts can be fetched
          countSequencerRef.current.invalidate();
          setNotifications((prev) =>
            prev.map((n) =>
              n.id === notification.id ? { ...n, read: false } : n
            )
          );
          setUnreadCount((prev) => prev + 1);
        }
      } catch {
        // Rollback on network failure
        countSequencerRef.current.invalidate();
        setNotifications((prev) =>
          prev.map((n) =>
            n.id === notification.id ? { ...n, read: false } : n
          )
        );
        setUnreadCount((prev) => prev + 1);
      } finally {
        setMarkingReadIds((prev) => {
          const next = new Set(prev);
          next.delete(notification.id);
          return next;
        });
      }
    }

    // Navigation using validated internal destination only
    if (isValidInternalPath(notification.link)) {
      setIsOpen(false);
      router.push(notification.link);
    }
  };

  // Mark all notifications as read
  const handleMarkAllAsRead = async () => {
    if (isMarkingAll || unreadCount === 0) return;

    setIsMarkingAll(true);
    // Invalidate any in-flight count request so it cannot overwrite 0
    countSequencerRef.current.invalidate();

    const previousNotifications = notifications;
    const previousCount = unreadCount;

    // Optimistic update
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);

    try {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
      });

      if (res.status === 401) {
        handleAuthExpiry();
        return;
      }

      if (!res.ok) {
        // Rollback
        countSequencerRef.current.invalidate();
        setNotifications(previousNotifications);
        setUnreadCount(previousCount);
      }
    } catch {
      // Rollback
      countSequencerRef.current.invalidate();
      setNotifications(previousNotifications);
      setUnreadCount(previousCount);
    } finally {
      setIsMarkingAll(false);
    }
  };

  const badgeCountDisplay = unreadCount > 99 ? "99+" : String(unreadCount);
  const bellAriaLabel =
    unreadCount > 0
      ? `Notifications (${badgeCountDisplay} unread)`
      : "Notifications";

  return (
    <div className={cn("relative", className)} ref={containerRef}>
      {/* Bell Button */}
      <button
        ref={bellButtonRef}
        type="button"
        onClick={toggleDropdown}
        aria-label={bellAriaLabel}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls="workspace-notifications-panel"
        className="
          relative
          rounded-lg
          p-2
          text-[var(--workspace-text-muted)]
          transition-colors
          hover:bg-[var(--workspace-background)]
          hover:text-[var(--workspace-text)]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[var(--workspace-primary)]
        "
      >
        <Bell className="h-[17px] w-[17px]" />

        {/* Unread badge: strictly hidden when count is 0 */}
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            data-testid="notification-unread-badge"
            className="
              absolute
              -top-1
              -right-1
              flex
              h-4
              min-w-4
              items-center
              justify-center
              rounded-full
              bg-[var(--workspace-primary)]
              px-1
              text-[9px]
              font-bold
              text-white
              shadow-sm
              ring-2
              ring-[var(--workspace-surface)]
            "
          >
            {badgeCountDisplay}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          id="workspace-notifications-panel"
          role="dialog"
          aria-label="Notifications"
          className="
            fixed
            left-3
            right-3
            top-[72px]
            z-50
            flex
            max-h-[min(520px,calc(100vh-90px))]
            flex-col
            overflow-hidden
            rounded-2xl
            border
            border-[var(--workspace-border)]
            bg-[var(--workspace-surface)]
            shadow-2xl
            backdrop-blur-xl
            sm:absolute
            sm:left-auto
            sm:right-0
            sm:top-full
            sm:mt-2
            sm:w-96
          "
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-[var(--workspace-border)] px-4 py-3 bg-[var(--workspace-surface)]">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[var(--workspace-text)]">
                Notifications
              </h3>
              {unreadCount > 0 && (
                <span
                  data-testid="unread-counter-pill"
                  className="inline-flex items-center rounded-full bg-[var(--workspace-primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--workspace-primary)]"
                >
                  {`${badgeCountDisplay} new`}
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={unreadCount === 0 || isMarkingAll}
              onClick={handleMarkAllAsRead}
              aria-label="Mark all notifications as read"
              className={cn(
                "inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--workspace-primary)]",
                unreadCount === 0 || isMarkingAll
                  ? "cursor-not-allowed text-[var(--workspace-text-subtle)] opacity-50"
                  : "cursor-pointer text-[var(--workspace-primary)] hover:bg-[var(--workspace-primary-soft)]"
              )}
            >
              {isMarkingAll ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <CheckCheck className="h-3.5 w-3.5" />
              )}
              <span>Mark all as read</span>
            </button>
          </div>

          {/* Content Body */}
          <div className="flex-1 overflow-y-auto">
            {isLoadingList ? (
              /* Loading skeleton state */
              <div
                className="divide-y divide-[var(--workspace-border)] p-4 space-y-3"
                data-testid="notifications-loading"
              >
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 pt-3 first:pt-0 animate-pulse"
                  >
                    <div className="h-8 w-8 rounded-lg bg-[var(--workspace-border)] shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 rounded bg-[var(--workspace-border)] w-3/4" />
                      <div className="h-2.5 rounded bg-[var(--workspace-border)] w-full" />
                      <div className="h-2 rounded bg-[var(--workspace-border)] w-1/4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : listError ? (
              /* Error state with retry */
              <div
                className="flex min-h-[200px] flex-col items-center justify-center p-6 text-center"
                data-testid="notifications-error"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-500 mb-3">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <p className="text-xs font-semibold text-[var(--workspace-text)]">
                  Failed to load notifications
                </p>
                <p className="mt-1 text-[11px] text-[var(--workspace-text-muted)] max-w-[240px]">
                  {listError}
                </p>
                <button
                  type="button"
                  onClick={fetchNotifications}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-3 py-1.5 text-xs font-medium text-[var(--workspace-text)] transition-colors hover:bg-[var(--workspace-background)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--workspace-primary)]"
                >
                  <RotateCw className="h-3 w-3" />
                  Try again
                </button>
              </div>
            ) : notifications.length === 0 ? (
              /* Empty state */
              <div
                className="flex min-h-[200px] flex-col items-center justify-center p-6 text-center"
                data-testid="notifications-empty"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--workspace-surface-soft)] text-[var(--workspace-text-subtle)] mb-3">
                  <Bell className="h-5 w-5" />
                </div>
                <p className="text-xs font-semibold text-[var(--workspace-text)]">
                  No notifications
                </p>
                <p className="mt-1 text-[11px] text-[var(--workspace-text-muted)] max-w-[220px]">
                  We will let you know when something arrives.
                </p>
              </div>
            ) : (
              /* Notifications list */
              <ul
                className="divide-y divide-[var(--workspace-border)]"
                data-testid="notifications-list"
              >
                {notifications.map((item) => {
                  const Icon = getNotificationIcon(item.type);
                  const iconStyle = getNotificationIconStyles(
                    item.type,
                    item.read
                  );
                  const isDestinationValid = isValidInternalPath(item.link);
                  const isMarking = markingReadIds.has(item.id);

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNotificationClick(item)}
                        disabled={isMarking}
                        aria-label={`${item.title}${item.read ? "" : " (unread)"}`}
                        className={cn(
                          "w-full text-left p-4 flex items-start gap-3 transition-colors",
                          "focus-visible:outline-none focus-visible:bg-[var(--workspace-background)] focus-visible:ring-1 focus-visible:ring-[var(--workspace-primary)]",
                          item.read
                            ? "bg-transparent hover:bg-[var(--workspace-background)]"
                            : "bg-[var(--workspace-primary-soft)]/20 hover:bg-[var(--workspace-primary-soft)]/35"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                            iconStyle
                          )}
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={cn(
                                "text-xs truncate",
                                item.read
                                  ? "font-medium text-[var(--workspace-text)]"
                                  : "font-semibold text-[var(--workspace-text)]"
                              )}
                            >
                              {item.title}
                            </p>
                            {!item.read && (
                              <span
                                className="h-2 w-2 shrink-0 rounded-full bg-[var(--workspace-primary)]"
                                title="Unread"
                                aria-hidden="true"
                              />
                            )}
                          </div>

                          <p className="mt-0.5 text-[11px] text-[var(--workspace-text-muted)] line-clamp-2 leading-relaxed">
                            {item.message}
                          </p>

                          <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] text-[var(--workspace-text-subtle)]">
                            <span>
                              {formatNotificationTime(item.createdAt)}
                            </span>
                            {isDestinationValid && (
                              <span className="inline-flex items-center gap-1 font-medium text-[var(--workspace-primary)]">
                                <span>View</span>
                                <ExternalLink className="h-2.5 w-2.5" />
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
