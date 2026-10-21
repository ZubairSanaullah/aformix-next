import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Briefcase,
  Users,
  CheckSquare,
  CalendarDays,
  Search,
  Wallet,
  BookOpen,
  BarChart3,
  Settings,
  FolderTree,
  Tags,
  Trash2,
  FileUp,
  PenLine,
  ImagePlus,
  PlusCircle,
  CalendarPlus,
  MessageSquare,
} from "lucide-react";

export interface NavSubItem {
  title: string;
  href: string;
  adminOnly?: boolean;
}

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  adminOnly?: boolean;
  children?: NavSubItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export interface QuickActionItem {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  adminOnly?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const workspaceNavigation: NavSection[] = [
  {
    title: "Main",
    items: [
      {
        title: "Dashboard",
        href: "/workspace",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Content",
    items: [
      {
        title: "Blog CMS",
        href: "/workspace/blog",
        icon: FileText,
        children: [
          { title: "All Posts", href: "/workspace/blog" },
          { title: "New Post", href: "/workspace/blog/create" },
          { title: "Trash", href: "/workspace/blog/trash" },
        ],
      },
      {
        title: "Media",
        href: "/workspace/media",
        icon: FileUp,
      },
      {
        title: "Trash",
        href: "/workspace/blog/trash",
        icon: Trash2,
      },
      {
        title: "Categories",
        href: "/workspace/categories",
        icon: FolderTree,
        adminOnly: true,
      },
      {
        title: "Tags",
        href: "/workspace/tags",
        icon: Tags,
        adminOnly: true,
      },
      {
        title: "Portfolio",
        href: "/workspace/portfolio",
        icon: Briefcase,
        adminOnly: true,
        children: [
          { title: "Projects", href: "/workspace/portfolio" },
          { title: "New Project", href: "/workspace/portfolio/create" },
          { title: "Categories", href: "/workspace/portfolio/categories" },
        ],
      },
      {
        title: "Knowledge Base",
        href: "/workspace/knowledge",
        icon: BookOpen,
        adminOnly: true,
        children: [
          { title: "Articles", href: "/workspace/knowledge" },
          { title: "Categories", href: "/workspace/knowledge/categories" },
        ],
      },
      {
        title: "SEO",
        href: "/workspace/seo",
        icon: Search,
        adminOnly: true,
        children: [
          { title: "Pages", href: "/workspace/seo/pages" },
          { title: "Settings", href: "/workspace/seo/settings" },
        ],
      },
      {
        title: "Product Reviews",
        href: "/workspace/reviews",
        icon: MessageSquare,
        adminOnly: true,
      },
    ],
  },
  {
    title: "Operations",
    items: [
      {
        title: "Projects",
        href: "/workspace/projects",
        icon: FolderKanban,
        adminOnly: true,
      },
      {
        title: "Tasks",
        href: "/workspace/tasks",
        icon: CheckSquare,
        adminOnly: true,
      },
      {
        title: "CRM",
        href: "/workspace/crm",
        icon: Users,
        adminOnly: true,
        children: [
          { title: "Overview", href: "/workspace/crm" },
          { title: "Contacts", href: "/workspace/crm/contacts" },
          { title: "Companies", href: "/workspace/crm/companies" },
          { title: "Leads", href: "/workspace/crm/leads" },
          { title: "Deals", href: "/workspace/crm/deals" },
          { title: "Pipelines", href: "/workspace/crm/deals/pipelines" },
          { title: "Activities", href: "/workspace/crm/activities" },
          { title: "Notes", href: "/workspace/crm/notes" },
        ],
      },
      {
        title: "Scheduler",
        href: "/workspace/scheduler",
        icon: CalendarDays,
        adminOnly: true,
      },
    ],
  },
  {
    title: "Business",
    items: [
      {
        title: "Analytics",
        href: "/workspace/analytics",
        icon: BarChart3,
        adminOnly: true,
      },
      {
        title: "Finance",
        href: "/workspace/finance",
        icon: Wallet,
        adminOnly: true,
        children: [
          { title: "Dashboard", href: "/workspace/finance" },
          { title: "Transactions", href: "/workspace/finance/transactions" },
          { title: "Categories", href: "/workspace/finance/categories" },
          { title: "Imports", href: "/workspace/finance/imports" },
        ],
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        title: "Settings",
        href: "/workspace/settings",
        icon: Settings,
      },
    ],
  },
];

/**
 * CRM sub-navigation derived directly from the workspace navigation hierarchy.
 */
export const crmNavigation: NavSubItem[] =
  workspaceNavigation
    .find((s) => s.title === "Operations")
    ?.items.find((i) => i.href === "/workspace/crm")?.children ?? [];

/**
 * Verified workspace quick actions linking to real, existing pages.
 */
export const workspaceQuickActions: QuickActionItem[] = [
  {
    title: "New Blog Post",
    description: "Create a new blog article.",
    icon: PenLine,
    href: "/workspace/blog/create",
  },
  {
    title: "Upload Portfolio",
    description: "Add a portfolio project.",
    icon: ImagePlus,
    href: "/workspace/portfolio/create",
    adminOnly: true,
  },
  {
    title: "New Transaction",
    description: "Record income or expense.",
    icon: PlusCircle,
    href: "/workspace/finance/transactions/new",
    adminOnly: true,
  },
  {
    title: "Schedule Event",
    description: "Create an event or meeting.",
    icon: CalendarPlus,
    href: "/workspace/scheduler/create",
    adminOnly: true,
  },
];

/**
 * Verified quick actions tailored for non-admin workspace users.
 */
export const workspaceUserQuickActions: QuickActionItem[] = [
  {
    title: "Write Article",
    description: "Create and publish a new blog article.",
    icon: PenLine,
    href: "/workspace/blog/create",
  },
  {
    title: "Upload Media",
    description: "Add images and files to your media library.",
    icon: FileUp,
    href: "/workspace/media",
  },
  {
    title: "My Articles",
    description: "Manage, edit, or archive your blog posts.",
    icon: FileText,
    href: "/workspace/blog",
  },
  {
    title: "Settings & Security",
    description: "Update your profile and password.",
    icon: Settings,
    href: "/workspace/settings",
  },
];

/**
 * Generates breadcrumb items from a given pathname using the workspace navigation hierarchy.
 */
export function getWorkspaceBreadcrumbs(
  pathname: string,
  dynamicLeaf?: string
): BreadcrumbItem[] {
  if (!pathname || pathname === "/workspace") {
    return [{ label: "Workspace" }];
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Workspace", href: "/workspace" },
  ];

  // Map of explicit known paths to titles
  const routeTitleMap: Record<string, string> = {};

  for (const section of workspaceNavigation) {
    for (const item of section.items) {
      routeTitleMap[item.href] = item.title;
      if (item.children) {
        for (const child of item.children) {
          if (child.href !== item.href) {
            routeTitleMap[child.href] = child.title;
          }
        }
      }
    }
  }

  // Additional known routes
  routeTitleMap["/workspace/finance/import"] = "Import";
  routeTitleMap["/workspace/finance/transactions/new"] = "New Transaction";
  routeTitleMap["/workspace/finance/categories/new"] = "New Category";
  routeTitleMap["/workspace/finance/imports/new"] = "New Import";
  routeTitleMap["/workspace/finance/imports/preview"] = "Import Preview";
  routeTitleMap["/workspace/scheduler/create"] = "Create Event";
  routeTitleMap["/workspace/crm/deals/board"] = "Board";
  routeTitleMap["/workspace/crm/deals/pipelines"] = "Pipelines";
  routeTitleMap["/workspace/search"] = "Search";
  routeTitleMap["/workspace/tasks/create"] = "Create Task";
  routeTitleMap["/workspace/blog/create"] = "New Post";
  routeTitleMap["/workspace/blog/trash"] = "Trash";
  routeTitleMap["/workspace/portfolio/create"] = "New Project";
  routeTitleMap["/workspace/knowledge/articles/new"] = "New Article";
  routeTitleMap["/workspace/seo/pages/create"] = "Create Page";
  routeTitleMap["/workspace/reviews"] = "Product Reviews";

  // Split path segments after /workspace
  const cleanPath = pathname.split("?")[0].replace(/\/$/, "");
  const segments = cleanPath.split("/").filter(Boolean);

  // Build breadcrumb segments progressively
  let currentPath = "";
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    currentPath += `/${segment}`;

    if (currentPath === "/workspace") {
      continue;
    }

    const isLast = i === segments.length - 1;
    const nextSegment = i < segments.length - 1 ? segments[i + 1] : undefined;
    let label = routeTitleMap[currentPath];

    if (!label) {
      if (segment === "create" || segment === "new") {
        label = "Create";
      } else if (segment === "edit") {
        label = "Edit";
      } else if (segment === "analysis") {
        label = "Analysis";
      } else if (segment === "trash") {
        label = "Trash";
      } else if (isLast && dynamicLeaf) {
        label = dynamicLeaf;
      } else if (!isLast && dynamicLeaf && (nextSegment === "edit" || nextSegment === "analysis")) {
        label = dynamicLeaf;
      } else if (
        segment.length > 20 ||
        /^[0-9a-f-]{6,}$/i.test(segment) ||
        /^c[a-z0-9]{20,}$/i.test(segment)
      ) {
        label = "Details";
      } else {
        label = segment.charAt(0).toUpperCase() + segment.slice(1);
      }
    }

    breadcrumbs.push({
      label,
      href: isLast ? undefined : currentPath,
    });
  }

  return breadcrumbs;
}