import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import {
    requireAdmin,
    assertAdmin,
    AuthorizationError,
    isAuthorizationError,
    handleAuthorizationError,
} from "@/lib/auth/authorization";

// Mock dependencies
vi.mock("@/auth", () => ({
    auth: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
    prisma: {
        user: {
            findUnique: vi.fn(),
        },
    },
}));

// Mock next/navigation
vi.mock("next/navigation", () => ({
    redirect: vi.fn((url: string) => {
        const err = new Error(`NEXT_REDIRECT:${url}`);
        (err as any).digest = `NEXT_REDIRECT;replace;${url};307;;`;
        throw err;
    }),
}));

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

// Import sample route handlers to verify server-side authorization enforcement
import { PATCH as patchSeoSettings } from "@/app/api/seo/settings/route";
import { POST as postCrmPipeline } from "@/app/api/crm/pipelines/route";
import { GET as getTasks } from "@/app/api/tasks/route";
import { POST as postCategory } from "@/app/api/categories/route";
import { POST as postTag } from "@/app/api/tags/route";
import { POST as postBulkPosts } from "@/app/api/posts/bulk/route";
import { DELETE as deleteTrashPosts } from "@/app/api/posts/trash/route";
import { GET as getFolders, POST as postFolder } from "@/app/api/folders/route";
import { GET as getAnalyticsOverview } from "@/app/api/analytics/overview/route";
import { POST as postProject } from "@/app/api/projects/route";
import { GET as getFinanceAudit } from "@/app/api/finance/audit/route";

// Import layouts to test direct URL access behavior
import { AccessRestricted } from "@/components/workspace/ui";
import SeoLayout from "@/app/workspace/seo/layout";
import CrmLayout from "@/app/workspace/crm/layout";
import SchedulerLayout from "@/app/workspace/scheduler/layout";
import TasksLayout from "@/app/workspace/tasks/layout";
import CategoriesLayout from "@/app/workspace/categories/layout";
import TagsLayout from "@/app/workspace/tags/layout";
import ProjectsLayout from "@/app/workspace/projects/layout";
import FinanceLayout from "@/app/workspace/finance/layout";
import AnalyticsLayout from "@/app/workspace/analytics/layout";
import KnowledgeLayout from "@/app/workspace/knowledge/layout";
import PortfolioLayout from "@/app/workspace/portfolio/layout";

describe("Phase 1.2 — Server-Side RBAC & Authorization Hardening", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe("Core Authorization Primitives (requireAdmin & assertAdmin)", () => {
        it("Case 1: Unauthenticated request to requireAdmin throws 401 AuthorizationError", async () => {
            vi.mocked(auth).mockResolvedValue(null as any);

            await expect(requireAdmin()).rejects.toThrow(AuthorizationError);

            try {
                await requireAdmin();
            } catch (err) {
                expect(isAuthorizationError(err)).toBe(true);
                if (isAuthorizationError(err)) {
                    expect(err.status).toBe(401);
                    expect(err.message).toBe("Authentication required.");
                }
            }
        });

        it("Case 2: Authenticated USER request to requireAdmin throws 403 AuthorizationError", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", email: "user@test.local", role: "USER" },
            } as any);

            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                name: "Standard User",
                email: "user@test.local",
                image: null,
                role: "USER",
            } as any);

            await expect(requireAdmin()).rejects.toThrow(AuthorizationError);

            try {
                await requireAdmin();
            } catch (err) {
                expect(isAuthorizationError(err)).toBe(true);
                if (isAuthorizationError(err)) {
                    expect(err.status).toBe(403);
                    expect(err.message).toBe("Administrator access required.");
                }
            }
        });

        it("Case 3: Authenticated ADMIN request to requireAdmin succeeds and returns admin user", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "admin-456", email: "admin@test.local", role: "ADMIN" },
            } as any);

            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "admin-456",
                name: "Admin User",
                email: "admin@test.local",
                image: null,
                role: "ADMIN",
            } as any);

            const user = await requireAdmin();
            expect(user).toBeDefined();
            expect(user.id).toBe("admin-456");
            expect(user.role).toBe("ADMIN");
        });

        it("Case 4: Unauthenticated request to assertAdmin returns 401 NextResponse JSON", async () => {
            vi.mocked(auth).mockResolvedValue(null as any);

            const result = await assertAdmin();
            expect(result.user).toBeNull();
            expect(result.error).not.toBeNull();
            expect(result.error?.status).toBe(401);

            const json = await result.error?.json();
            expect(json.error).toBe("Authentication required.");
        });

        it("Case 5: Authenticated USER request to assertAdmin returns 403 NextResponse JSON", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", email: "user@test.local", role: "USER" },
            } as any);

            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                name: "Standard User",
                email: "user@test.local",
                image: null,
                role: "USER",
            } as any);

            const result = await assertAdmin();
            expect(result.user).toBeNull();
            expect(result.error).not.toBeNull();
            expect(result.error?.status).toBe(403);

            const json = await result.error?.json();
            expect(json.error).toBe("Administrator access required.");
        });

        it("Case 6: Authenticated ADMIN request to assertAdmin returns user and null error", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "admin-456", email: "admin@test.local", role: "ADMIN" },
            } as any);

            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "admin-456",
                name: "Admin User",
                email: "admin@test.local",
                image: null,
                role: "ADMIN",
            } as any);

            const result = await assertAdmin();
            expect(result.error).toBeNull();
            expect(result.user).not.toBeNull();
            expect(result.user?.role).toBe("ADMIN");
        });
    });

    describe("Case 7 & Role Escalation Defense", () => {
        it("Defends against role escalation in request body / query parameters", async () => {
            // Attacker session has role USER in database
            vi.mocked(auth).mockResolvedValue({
                user: { id: "attacker-id", email: "attacker@test.local", role: "USER" },
            } as any);

            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "attacker-id",
                name: "Attacker",
                email: "attacker@test.local",
                image: null,
                role: "USER",
            } as any);

            // Attacker crafts payload attempting privilege escalation
            const maliciousPayload = {
                siteTitle: "Hacked Site",
                role: "ADMIN",
                isAdmin: true,
                permissions: ["ALL"],
            };

            const req = new NextRequest("http://localhost:3000/api/seo/settings?role=ADMIN", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    "X-User-Role": "ADMIN",
                },
                body: JSON.stringify(maliciousPayload),
            });

            const res = await patchSeoSettings(req);
            expect(res.status).toBe(403);

            const json = await res.json();
            expect(json.error).toBe("Administrator access required.");
        });

        it("Rejects unauthenticated call to /api/seo/settings with 401", async () => {
            vi.mocked(auth).mockResolvedValue(null as any);

            const req = new NextRequest("http://localhost:3000/api/seo/settings", {
                method: "PATCH",
                body: JSON.stringify({ siteTitle: "Aformix" }),
            });

            const res = await patchSeoSettings(req);
            expect(res.status).toBe(401);
        });

        it("Rejects USER call to /api/crm/pipelines with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const req = new NextRequest("http://localhost:3000/api/crm/pipelines", {
                method: "POST",
                body: JSON.stringify({ name: "Q1 Deals" }),
            });

            const res = await postCrmPipeline(req);
            expect(res.status).toBe(403);
            const json = await res.json();
            expect(json.error).toBe("Administrator access required.");
        });

        it("Rejects USER call to /api/tasks with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const req = new NextRequest("http://localhost:3000/api/tasks");
            const res = await getTasks(req);
            expect(res.status).toBe(403);
        });

        it("Rejects USER call to /api/categories with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const req = new NextRequest("http://localhost:3000/api/categories", {
                method: "POST",
                body: JSON.stringify({ name: "New Category" }),
            });

            const res = await postCategory(req);
            expect(res.status).toBe(403);
        });

        it("Rejects USER call to /api/tags with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const req = new NextRequest("http://localhost:3000/api/tags", {
                method: "POST",
                body: JSON.stringify({ name: "New Tag" }),
            });

            const res = await postTag(req);
            expect(res.status).toBe(403);
        });

        it("Rejects unauthenticated call to /api/posts/bulk with 401", async () => {
            vi.mocked(auth).mockResolvedValue(null as any);

            const req = new NextRequest("http://localhost:3000/api/posts/bulk", {
                method: "POST",
                body: JSON.stringify({ ids: ["p1"], action: "publish" }),
            });

            const res = await postBulkPosts(req);
            expect(res.status).toBe(401);
            const json = await res.json();
            expect(json.error).toBe("Authentication required.");
        });

        it("Rejects USER call to /api/posts/bulk with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const req = new NextRequest("http://localhost:3000/api/posts/bulk", {
                method: "POST",
                body: JSON.stringify({ ids: ["p1"], action: "publish" }),
            });

            const res = await postBulkPosts(req);
            expect(res.status).toBe(403);
            const json = await res.json();
            expect(json.error).toBe("Administrator access required.");
        });

        it("Rejects USER call to /api/posts/trash with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const res = await deleteTrashPosts();
            expect(res.status).toBe(403);
            const json = await res.json();
            expect(json.error).toBe("Administrator access required.");
        });

        it("Rejects unauthenticated call to /api/folders with 401", async () => {
            vi.mocked(auth).mockResolvedValue(null as any);

            const res = await getFolders();
            expect(res.status).toBe(401);
            const json = await res.json();
            expect(json.error).toBe("Authentication required.");
        });

        it("Rejects USER call to /api/folders with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const req = new NextRequest("http://localhost:3000/api/folders", {
                method: "POST",
                body: JSON.stringify({ name: "New Folder" }),
            });

            const res = await postFolder(req);
            expect(res.status).toBe(403);
            const json = await res.json();
            expect(json.error).toBe("Administrator access required.");
        });

        it("Rejects USER call to /api/analytics/overview with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const req = new NextRequest("http://localhost:3000/api/analytics/overview");
            const res = await getAnalyticsOverview(req);
            expect(res.status).toBe(403);
            const json = await res.json();
            expect(json.error).toBe("Administrator access required.");
        });

        it("Rejects USER call to /api/projects with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const req = new NextRequest("http://localhost:3000/api/projects", {
                method: "POST",
                body: JSON.stringify({ name: "Classified Project" }),
            });

            const res = await postProject(req);
            expect(res.status).toBe(403);
            const json = await res.json();
            expect(json.error).toBe("Administrator access required.");
        });

        it("Rejects USER call to /api/finance/audit with 403", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-1",
                role: "USER",
            } as any);

            const req = new NextRequest("http://localhost:3000/api/finance/audit");
            const res = await getFinanceAudit(req);
            expect(res.status).toBe(403);
            const json = await res.json();
            expect(json.error).toBe("Administrator access required.");
        });
    });

    describe("Case 7: Direct URL Layout Access Guards", () => {
        it("Direct URL to /workspace/seo layout by USER renders AccessRestricted and not children", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await SeoLayout({ children: "SECRET_SEO_CHILDREN" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("SEO");
            expect(JSON.stringify(result)).not.toContain("SECRET_SEO_CHILDREN");
        });

        it("Direct URL to /workspace/seo layout when unauthenticated redirects to /login", async () => {
            vi.mocked(auth).mockResolvedValue(null as any);

            await expect(SeoLayout({ children: "CONTENT" as any })).rejects.toThrow("NEXT_REDIRECT:/login");
            expect(redirect).toHaveBeenCalledWith("/login");
        });

        it("Direct URL to /workspace/crm layout by USER renders AccessRestricted and not children", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await CrmLayout({ children: "SECRET_CRM_CHILDREN" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("CRM");
            expect(JSON.stringify(result)).not.toContain("SECRET_CRM_CHILDREN");
        });

        it("Direct URL to /workspace/scheduler layout by USER renders AccessRestricted", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await SchedulerLayout({ children: "SCHEDULER_SECRET" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("Scheduler");
            expect(JSON.stringify(result)).not.toContain("SCHEDULER_SECRET");
        });

        it("Direct URL to /workspace/tasks layout by USER renders AccessRestricted", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await TasksLayout({ children: "TASKS_SECRET" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("Tasks");
            expect(JSON.stringify(result)).not.toContain("TASKS_SECRET");
        });

        it("Direct URL to /workspace/categories layout by USER renders AccessRestricted", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await CategoriesLayout({ children: "CATEGORIES_SECRET" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("Categories");
            expect(JSON.stringify(result)).not.toContain("CATEGORIES_SECRET");
        });

        it("Direct URL to /workspace/tags layout by USER renders AccessRestricted", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await TagsLayout({ children: "TAGS_SECRET" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("Tags");
            expect(JSON.stringify(result)).not.toContain("TAGS_SECRET");
        });

        it("Direct URL to /workspace/projects layout by USER renders AccessRestricted", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await ProjectsLayout({ children: "PROJECTS_SECRET" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("Projects");
            expect(JSON.stringify(result)).not.toContain("PROJECTS_SECRET");
        });

        it("Direct URL to /workspace/finance layout by USER renders AccessRestricted", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await FinanceLayout({ children: "FINANCE_SECRET" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("Finance");
            expect(JSON.stringify(result)).not.toContain("FINANCE_SECRET");
        });

        it("Direct URL to /workspace/analytics layout by USER renders AccessRestricted", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await AnalyticsLayout({ children: "ANALYTICS_SECRET" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("Analytics");
            expect(JSON.stringify(result)).not.toContain("ANALYTICS_SECRET");
        });

        it("Direct URL to /workspace/knowledge layout by USER renders AccessRestricted", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await KnowledgeLayout({ children: "KNOWLEDGE_SECRET" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("Knowledge Base");
            expect(JSON.stringify(result)).not.toContain("KNOWLEDGE_SECRET");
        });

        it("Direct URL to /workspace/portfolio layout by USER renders AccessRestricted", async () => {
            vi.mocked(auth).mockResolvedValue({
                user: { id: "user-123", role: "USER" },
            } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue({
                id: "user-123",
                role: "USER",
            } as any);

            const result = await PortfolioLayout({ children: "PORTFOLIO_SECRET" as any });
            expect(result).toBeDefined();
            expect((result as any).type).toBe(AccessRestricted);
            expect((result as any).props.title).toBe("Portfolio");
            expect(JSON.stringify(result)).not.toContain("PORTFOLIO_SECRET");
        });
    });
});
