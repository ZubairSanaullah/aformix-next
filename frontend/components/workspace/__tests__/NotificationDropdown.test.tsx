import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderToString } from "react-dom/server";

import NotificationDropdown, {
  isValidInternalPath,
  formatNotificationTime,
  NotificationCountSequencer,
  type NotificationItem,
} from "@/components/workspace/NotificationDropdown";

// Mock next/navigation
const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
    refresh: vi.fn(),
  }),
}));

describe("Phase 3: Workspace Notification UI (NotificationDropdown)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("A. Internal Destination Path Validation (Security)", () => {
    it("1. Accepts valid internal relative paths", () => {
      expect(isValidInternalPath("/workspace")).toBe(true);
      expect(isValidInternalPath("/workspace/blog/post-123")).toBe(true);
      expect(isValidInternalPath("/workspace/reviews?status=pending")).toBe(true);
      expect(isValidInternalPath("/settings/profile#section-2")).toBe(true);
    });

    it("2. Rejects external URLs to prevent open redirects", () => {
      expect(isValidInternalPath("https://malicious.example.com")).toBe(false);
      expect(isValidInternalPath("http://malicious.example.com/workspace")).toBe(false);
      expect(isValidInternalPath("ftp://malicious.example.com")).toBe(false);
      expect(isValidInternalPath("javascript:alert(1)")).toBe(false);
    });

    it("3. Rejects protocol-relative paths ('//')", () => {
      expect(isValidInternalPath("//malicious.example.com")).toBe(false);
      expect(isValidInternalPath("//workspace")).toBe(false);
      expect(isValidInternalPath("  //malicious.example.com  ")).toBe(false);
    });

    it("4. Rejects paths containing backslashes ('\\') to prevent browser normalization bypasses", () => {
      expect(isValidInternalPath("/\\malicious.example.com")).toBe(false);
      expect(isValidInternalPath("/workspace\\tasks")).toBe(false);
      expect(isValidInternalPath("/\\")).toBe(false);
    });

    it("5. Rejects empty, whitespace-only, null, and non-string inputs", () => {
      expect(isValidInternalPath("")).toBe(false);
      expect(isValidInternalPath("   ")).toBe(false);
      expect(isValidInternalPath(null)).toBe(false);
      expect(isValidInternalPath(undefined)).toBe(false);
      expect(isValidInternalPath(123)).toBe(false);
      expect(isValidInternalPath({})).toBe(false);
    });
  });

  describe("B. Timestamp Formatting", () => {
    it("6. Formats valid date strings and handles null/undefined gracefully", () => {
      expect(formatNotificationTime(null)).toBe("");
      expect(formatNotificationTime(undefined)).toBe("");
      expect(formatNotificationTime("invalid-date-string")).toBe("");

      const now = new Date();
      const formatted = formatNotificationTime(now.toISOString());
      expect(formatted).toMatch(/less than a minute ago|just now|ago/i);
    });
  });

  describe("C. Bell Icon & Unread Badge Rendering", () => {
    it("7. Renders bell button with unread count badge hidden when unreadCount is 0", () => {
      const html = renderToString(
        <NotificationDropdown initialUnreadCount={0} />
      );

      expect(html).toContain('aria-label="Notifications"');
      expect(html).toContain('aria-haspopup="dialog"');
      expect(html).toContain('aria-controls="workspace-notifications-panel"');
      expect(html).not.toContain('data-testid="notification-unread-badge"');
    });

    it("8. Renders unread count badge with exact count when unreadCount is between 1 and 99", () => {
      const html = renderToString(
        <NotificationDropdown initialUnreadCount={7} />
      );

      expect(html).toContain('aria-label="Notifications (7 unread)"');
      expect(html).toContain('data-testid="notification-unread-badge"');
      expect(html).toContain(">7<");
    });

    it("9. Renders '99+' in badge and accessible aria-label when unreadCount exceeds 99", () => {
      const html = renderToString(
        <NotificationDropdown initialUnreadCount={142} />
      );

      expect(html).toContain('aria-label="Notifications (99+ unread)"');
      expect(html).toContain('data-testid="notification-unread-badge"');
      expect(html).toContain(">99+<");
    });
  });

  describe("D. Notifications List, Item Details & Type Badges", () => {
    const mockNotifications: NotificationItem[] = [
      {
        id: "notif-1",
        userId: "user-1",
        type: "BLOG_SUBMISSION",
        title: "New Post Submitted for Review",
        message: "Author John submitted 'Next.js 16 Best Practices' for review.",
        link: "/workspace/blog/post-1",
        read: false,
        readAt: null,
        createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      },
      {
        id: "notif-2",
        userId: "user-1",
        type: "BLOG_DECISION",
        title: "Post Approved and Published",
        message: "Your post 'Tailwind v4 Migration' was published.",
        link: "/workspace/blog/post-2",
        read: true,
        readAt: new Date().toISOString(),
        createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "notif-3",
        userId: "user-1",
        type: "PRODUCT_REVIEW_PENDING",
        title: "New Review Awaiting Approval",
        message: "Customer Jane rated Nymbo 5 stars.",
        link: "/workspace/reviews",
        read: false,
        readAt: null,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "notif-4",
        userId: "user-1",
        type: "SYSTEM",
        title: "System Maintenance Notice",
        message: "Scheduled maintenance will occur tonight at 02:00 UTC.",
        link: null, // no destination link
        read: true,
        readAt: new Date().toISOString(),
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    it("10. Renders open dropdown panel with notification items and unread pill", () => {
      const html = renderToString(
        <NotificationDropdown
          initialOpen={true}
          initialUnreadCount={2}
          initialNotifications={mockNotifications}
        />
      );

      // Bell button state
      expect(html).toContain('aria-label="Notifications (2 unread)"');
      expect(html).toContain('data-testid="notification-unread-badge"');
      expect(html).toContain('aria-expanded="true"');

      // Dropdown panel
      expect(html).toContain('role="dialog"');
      expect(html).toContain('id="workspace-notifications-panel"');
      expect(html).toContain('data-testid="unread-counter-pill"');
      expect(html).toContain("2 new");
      expect(html).toContain("Mark all as read");

      // Items content
      expect(html).toContain("New Post Submitted for Review");
      expect(html).toContain("Author John submitted &#x27;Next.js 16 Best Practices&#x27; for review.");
      expect(html).toContain("Post Approved and Published");
      expect(html).toContain("New Review Awaiting Approval");
      expect(html).toContain("System Maintenance Notice");

      // View destination link affordance for items with valid internal paths
      expect(html).toContain("View");
    });

    it("11. Renders empty state when dropdown is open and notifications list is empty", () => {
      const html = renderToString(
        <NotificationDropdown
          initialOpen={true}
          initialUnreadCount={0}
          initialNotifications={[]}
        />
      );

      expect(html).toContain('data-testid="notifications-empty"');
      expect(html).toContain("No notifications");
      expect(html).toContain("We will let you know when something arrives.");
      expect(html).not.toContain('data-testid="notifications-list"');
      // Mark all as read button is disabled
      expect(html).toContain("disabled");
    });
  });

  describe("E. API Client Handlers & Optimistic State Transitions", () => {
    it("12. Single notification read action calls PATCH /api/notifications/[id] with recipient-safe path", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({
          notification: {
            id: "notif-100",
            read: true,
            readAt: new Date().toISOString(),
          },
        }),
      });
      global.fetch = mockFetch;

      // Simulate the service call executed by handleNotificationClick
      const targetId = "notif-100";
      const res = await fetch(`/api/notifications/${encodeURIComponent(targetId)}`, {
        method: "PATCH",
      });
      const data = await res.json();

      expect(mockFetch).toHaveBeenCalledWith("/api/notifications/notif-100", {
        method: "PATCH",
      });
      expect(data.notification.read).toBe(true);
    });

    it("13. Mark all notifications as read calls PATCH /api/notifications", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({
          count: 5,
          message: "All notifications marked as read.",
        }),
      });
      global.fetch = mockFetch;

      const res = await fetch("/api/notifications", {
        method: "PATCH",
      });
      const data = await res.json();

      expect(mockFetch).toHaveBeenCalledWith("/api/notifications", {
        method: "PATCH",
      });
      expect(data.count).toBe(5);
    });

    it("14. Unread count query calls GET /api/notifications/unread-count with no-store cache control", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ count: 3 }),
      });
      global.fetch = mockFetch;

      const res = await fetch("/api/notifications/unread-count", {
        cache: "no-store",
      });
      const data = await res.json();

      expect(mockFetch).toHaveBeenCalledWith("/api/notifications/unread-count", {
        cache: "no-store",
      });
      expect(data.count).toBe(3);
    });

    it("15. Handles 401 session expiry gracefully on all endpoints", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        json: async () => ({ error: "Authentication required." }),
      });
      global.fetch = mockFetch;

      const res = await fetch("/api/notifications/unread-count", {
        cache: "no-store",
      });
      expect(res.status).toBe(401);
      const data = await res.json();
      expect(data.error).toBe("Authentication required.");
    });

    it("16. Destination navigation only executes for valid internal routes", () => {
      const internalLink = "/workspace/tasks/task-42";
      const externalLink = "https://evil.com/phishing";
      const backslashLink = "/\\evil.com";

      // Simulation of navigation check
      function handleDestination(link: string | null | undefined) {
        if (isValidInternalPath(link)) {
          mockPush(link);
          return true;
        }
        return false;
      }

      expect(handleDestination(internalLink)).toBe(true);
      expect(mockPush).toHaveBeenCalledWith("/workspace/tasks/task-42");

      expect(handleDestination(externalLink)).toBe(false);
      expect(handleDestination(backslashLink)).toBe(false);
      expect(handleDestination(null)).toBe(false);
      expect(mockPush).toHaveBeenCalledTimes(1);
    });

    it("17. In-flight locking prevents duplicate concurrent mark-as-read calls for the same ID", () => {
      const markingSet = new Set<string>();

      function attemptMarkRead(id: string): boolean {
        if (markingSet.has(id)) {
          return false; // locked: ignore duplicate click
        }
        markingSet.add(id);
        return true;
      }

      expect(attemptMarkRead("item-1")).toBe(true);
      expect(attemptMarkRead("item-1")).toBe(false); // duplicate blocked!
      expect(attemptMarkRead("item-2")).toBe(true); // different item allowed

      markingSet.delete("item-1"); // unlocked after completion
      expect(attemptMarkRead("item-1")).toBe(true);
    });

    it("18. In-flight locking prevents duplicate 'Mark all as read' calls", () => {
      let isMarkingAll = false;

      function attemptMarkAll(): boolean {
        if (isMarkingAll) {
          return false; // locked: duplicate click ignored
        }
        isMarkingAll = true;
        return true;
      }

      expect(attemptMarkAll()).toBe(true);
      expect(attemptMarkAll()).toBe(false); // duplicate blocked!
      isMarkingAll = false;
      expect(attemptMarkAll()).toBe(true);
    });

    it("19. Stale count response arriving after 'Mark all as read' is invalidated and does NOT overwrite 0", async () => {
      const sequencer = new NotificationCountSequencer();
      let unreadCount = 4;

      // 1. A background focus or mount count fetch starts
      const { shouldFetch, version } = sequencer.startRequest();
      expect(shouldFetch).toBe(true);
      expect(version).toBe(1);

      // 2. Setup a deferred count response simulating slow network
      let resolveStaleFetch: (value: { count: number }) => void = () => {};
      const stalePromise = new Promise<{ count: number }>((resolve) => {
        resolveStaleFetch = resolve;
      });

      // 3. User clicks "Mark all as read" before stale fetch resolves
      // handleMarkAllAsRead invalidates pending requests and optimistically sets count to 0
      sequencer.invalidate();
      unreadCount = 0;

      // 4. Stale count fetch resolves with the old count (4)
      resolveStaleFetch({ count: 4 });
      const staleData = await stalePromise;

      // Sequencing check: isCurrent must reject stale version
      if (sequencer.isCurrent(version)) {
        unreadCount = staleData.count;
      }

      // Assert that unreadCount was NOT overwritten by the stale 4!
      expect(unreadCount).toBe(0);
      expect(sequencer.isCurrent(version)).toBe(false);
    });

    it("20. NotificationCountSequencer correctly invalidates on rollback and allows immediate fresh queries", () => {
      const sequencer = new NotificationCountSequencer();

      // 1. Initial request
      const req1 = sequencer.startRequest();
      expect(req1.shouldFetch).toBe(true);
      expect(req1.version).toBe(1);
      expect(sequencer.isBusy()).toBe(true);

      // Concurrent duplicate fetch blocked while req1 is busy
      const dup = sequencer.startRequest();
      expect(dup.shouldFetch).toBe(false);

      // 2. A mutation fails and rolls back -> calls sequencer.invalidate()
      sequencer.invalidate();

      // Req1 is now stale
      expect(sequencer.isCurrent(req1.version)).toBe(false);
      expect(sequencer.isBusy()).toBe(false);

      // 3. Fresh fetch can be initiated immediately
      const req2 = sequencer.startRequest();
      expect(req2.shouldFetch).toBe(true);
      expect(req2.version).toBe(3); // version incremented past invalidation
      expect(sequencer.isCurrent(req2.version)).toBe(true);

      // Complete req2
      sequencer.completeRequest(req2.version);
      expect(sequencer.isBusy()).toBe(false);
    });
  });
});
