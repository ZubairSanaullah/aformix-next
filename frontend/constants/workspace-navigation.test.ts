import { describe, it, expect } from "vitest";
import {
  workspaceNavigation,
  crmNavigation,
  getWorkspaceBreadcrumbs,
  workspaceQuickActions,
  workspaceUserQuickActions,
} from "./workspace-navigation";

describe("workspace-navigation source of truth", () => {
  it("crmNavigation is derived directly from Operations > CRM children", () => {
    expect(crmNavigation.length).toBeGreaterThan(0);
    const operations = workspaceNavigation.find((s) => s.title === "Operations");
    const crm = operations?.items.find((i) => i.href === "/workspace/crm");
    expect(crmNavigation).toBe(crm?.children);
    expect(crmNavigation.map((i) => i.title)).toEqual([
      "Overview",
      "Contacts",
      "Companies",
      "Leads",
      "Deals",
      "Pipelines",
      "Activities",
      "Notes",
    ]);
  });

  it("includes Product Reviews moderation in Content section with adminOnly flag", () => {
    const content = workspaceNavigation.find((s) => s.title === "Content");
    const reviewsItem = content?.items.find((i) => i.href === "/workspace/reviews");
    expect(reviewsItem).toBeDefined();
    expect(reviewsItem?.title).toBe("Product Reviews");
    expect(reviewsItem?.adminOnly).toBe(true);
  });
});

describe("getWorkspaceBreadcrumbs", () => {
  it("returns base workspace item for /workspace", () => {
    const crumbs = getWorkspaceBreadcrumbs("/workspace");
    expect(crumbs).toEqual([{ label: "Workspace" }]);
  });

  it("handles top-level modules correctly", () => {
    expect(getWorkspaceBreadcrumbs("/workspace/crm")).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "CRM", href: undefined },
    ]);

    expect(getWorkspaceBreadcrumbs("/workspace/finance")).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "Finance", href: undefined },
    ]);

    expect(getWorkspaceBreadcrumbs("/workspace/tasks")).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "Tasks", href: undefined },
    ]);

    expect(getWorkspaceBreadcrumbs("/workspace/search")).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "Search", href: undefined },
    ]);

    expect(getWorkspaceBreadcrumbs("/workspace/reviews")).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "Product Reviews", href: undefined },
    ]);
  });

  it("resolves nested CRM routes with proper module parent rather than child alias", () => {
    const contactsCrumbs = getWorkspaceBreadcrumbs("/workspace/crm/contacts");
    expect(contactsCrumbs).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "CRM", href: "/workspace/crm" },
      { label: "Contacts", href: undefined },
    ]);

    const dealsCrumbs = getWorkspaceBreadcrumbs("/workspace/crm/deals");
    expect(dealsCrumbs).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "CRM", href: "/workspace/crm" },
      { label: "Deals", href: undefined },
    ]);

    const pipelinesCrumbs = getWorkspaceBreadcrumbs("/workspace/crm/deals/pipelines");
    expect(pipelinesCrumbs).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "CRM", href: "/workspace/crm" },
      { label: "Deals", href: "/workspace/crm/deals" },
      { label: "Pipelines", href: undefined },
    ]);
    expect(contactsCrumbs.some((c) => c.label === "Overview")).toBe(false);
  });

  it("resolves nested Finance routes with Finance parent", () => {
    const txCrumbs = getWorkspaceBreadcrumbs("/workspace/finance/transactions");
    expect(txCrumbs).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "Finance", href: "/workspace/finance" },
      { label: "Transactions", href: undefined },
    ]);
    expect(txCrumbs.some((c) => c.label === "Dashboard")).toBe(false);

    const newTxCrumbs = getWorkspaceBreadcrumbs("/workspace/finance/transactions/new");
    expect(newTxCrumbs).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "Finance", href: "/workspace/finance" },
      { label: "Transactions", href: "/workspace/finance/transactions" },
      { label: "New Transaction", href: undefined },
    ]);
  });

  it("supports dynamicLeaf for detail and edit pages", () => {
    const detailCrumbs = getWorkspaceBreadcrumbs(
      "/workspace/crm/contacts/cuid1234567890abcdefgh",
      "Alice Smith"
    );
    expect(detailCrumbs).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "CRM", href: "/workspace/crm" },
      { label: "Contacts", href: "/workspace/crm/contacts" },
      { label: "Alice Smith", href: undefined },
    ]);

    const editCrumbs = getWorkspaceBreadcrumbs(
      "/workspace/crm/contacts/cuid1234567890abcdefgh/edit",
      "Alice Smith"
    );
    expect(editCrumbs).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "CRM", href: "/workspace/crm" },
      { label: "Contacts", href: "/workspace/crm/contacts" },
      { label: "Alice Smith", href: "/workspace/crm/contacts/cuid1234567890abcdefgh" },
      { label: "Edit", href: undefined },
    ]);
  });

  it("never attaches CRM as a parent to global Search and correctly attaches CRM to CRM Notes", () => {
    const searchCrumbs = getWorkspaceBreadcrumbs("/workspace/search");
    expect(searchCrumbs.some((c) => c.label === "CRM")).toBe(false);

    const crmNotesCrumbs = getWorkspaceBreadcrumbs("/workspace/crm/notes");
    expect(crmNotesCrumbs.some((c) => c.label === "CRM")).toBe(true);
    expect(crmNotesCrumbs).toEqual([
      { label: "Workspace", href: "/workspace" },
      { label: "CRM", href: "/workspace/crm" },
      { label: "Notes", href: undefined },
    ]);
  });
});

describe("quick actions source of truth", () => {
  it("workspaceQuickActions contains verified valid workspace actions", () => {
    expect(workspaceQuickActions.length).toBe(4);
    for (const action of workspaceQuickActions) {
      expect(action.title).toBeTruthy();
      expect(action.description).toBeTruthy();
      expect(action.icon).toBeTruthy();
      expect(action.href.startsWith("/workspace/")).toBe(true);
    }

    const adminActions = workspaceQuickActions.filter((a) => a.adminOnly);
    expect(adminActions.map((a) => a.href)).toEqual([
      "/workspace/portfolio/create",
      "/workspace/finance/transactions/new",
      "/workspace/scheduler/create",
    ]);
  });

  it("workspaceUserQuickActions contains only accessible, non-admin actions", () => {
    expect(workspaceUserQuickActions.length).toBe(4);
    for (const action of workspaceUserQuickActions) {
      expect(action.title).toBeTruthy();
      expect(action.description).toBeTruthy();
      expect(action.icon).toBeTruthy();
      expect(action.href.startsWith("/workspace/")).toBe(true);
      expect(action.adminOnly).toBeFalsy();
    }

    expect(workspaceUserQuickActions.map((a) => a.href)).toEqual([
      "/workspace/blog/create",
      "/workspace/media",
      "/workspace/blog",
      "/workspace/settings",
    ]);
  });
});
