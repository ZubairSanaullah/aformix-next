import type { Resource } from "@/types/resource";

export const resources: Resource[] = [
  {
    title: "30 AI Prompts Every Business Owner Should Save",
    slug: "30-ai-prompts-business-owners",
    category: "AI",
    type: "Prompt Pack",
    level: "Beginner",
    description:
      "30 ready-to-use AI prompts for marketing, sales, operations, and strategy, built around a five-part formula you can reuse for anything.",
    coverImage: "/images/resources/ai-prompts.svg",
    previewImage: "/images/resources/ai-prompts-preview.svg",
    pdf: "/downloads/30-AI-Prompts-Every-Business-Owner-Should-Save.pdf",
    pages: 26,
    fileSize: "0.17 MB",
    readingTime: 12,
    updatedAt: "2026-09-12",
    version: "1.0",
    publishedAt: "2026-09-12",
    keywords: [
      "AI prompts",
      "ChatGPT",
      "prompt engineering",
      "business AI use",
      "marketing prompts",
      "sales prompts",
    ],
    featured: true,
    relatedResources: ["ai-automation-troubleshooting-guide", "ai-lead-automation-guide"],
    overview:
      "A practical library of 30 copy-and-paste prompts organized into marketing, sales, operations, and strategy, plus the underlying five-part formula (Role, Context, Task, Format, Constraints) so you can write your own prompts once you understand the pattern.",
    learnings: [
      "The Role-Context-Task-Format-Constraints prompt formula",
      "Marketing & content prompts (captions, blog outlines, ad copy)",
      "Sales & customer support prompts (outreach, objections, proposals)",
      "Operations & productivity prompts (SOPs, planning, project plans)",
      "Business strategy prompts (SWOT, competitive analysis, pricing)",
      "7 common prompt mistakes that produce generic AI output",
    ],
    audience: ["Business owners", "Marketing teams", "Freelancers", "Founders"],
    whyItExists:
      "Most people copy a generic prompt, get a mediocre answer, and give up on AI altogether. This library exists to show that the problem is almost never the AI — it's the prompt — and gives business owners a repeatable structure for getting usable results instead of a rewrite-from-scratch.",
    faqs: [
      {
        question: "Do I need to know how to write prompts already?",
        answer:
          "No. The guide teaches a simple five-part formula (Role, Context, Task, Format, Constraints) you can apply to any prompt, with 30 examples already built using it.",
      },
      {
        question: "Which AI tools do these prompts work with?",
        answer:
          "They're written to work with ChatGPT, Claude, or Gemini, since they rely on structure and context rather than any tool-specific feature.",
      },
    ],
  },
  {
    title: "AI Automation Troubleshooting Guide",
    slug: "ai-automation-troubleshooting-guide",
    category: "AI",
    type: "Guide",
    level: "Intermediate",
    description:
      "7 checks to work through when a business automation isn't performing the way it should, before assuming it needs to be rebuilt.",
    coverImage: "/images/resources/ai-automation-troubleshooting.svg",
    previewImage: "/images/resources/ai-automation-troubleshooting-preview.svg",
    pdf: "/downloads/AI-Automation-Troubleshooting-Guide.pdf",
    pages: 8,
    fileSize: "2.2 MB",
    readingTime: 6,
    updatedAt: "2026-09-12",
    version: "1.0",
    publishedAt: "2026-09-12",
    keywords: [
      "AI automation",
      "workflow troubleshooting",
      "automation checklist",
      "human-in-the-loop",
      "workflow monitoring",
    ],
    featured: false,
    relatedResources: ["ai-lead-automation-guide", "30-ai-prompts-business-owners"],
    overview:
      "A diagnostic guide for teams whose AI automations feel unreliable or have stalled. It walks through seven checks — from fixing the underlying process to adding human review and monitoring — before assuming the automation itself needs replacing.",
    learnings: [
      "Fixing a broken process before automating it",
      "Starting with one process instead of automating everything at once",
      "Adding human review checkpoints for low-confidence decisions",
      "Monitoring automation performance on a weekly cadence",
      "Choosing the right tool for the task (simple automation vs. AI assistant vs. AI agent)",
      "An automation readiness checklist to run before launch",
    ],
    audience: ["Business owners", "Operations teams", "Teams running AI automations"],
    whyItExists:
      "Many teams blame their AI tools when the real issue is an unreviewed process, a missing monitoring step, or the wrong tool for the job. This guide gives a structured way to debug an underperforming automation before assuming a rebuild is needed.",
    faqs: [
      {
        question: "Is this guide only useful for technical teams?",
        answer:
          "No. It's written for anyone running a business automation, with practical checks rather than code-level debugging.",
      },
      {
        question: "What if my automation still isn't working after these checks?",
        answer:
          "At that point the guide recommends a structured workflow review, since the failure is more often in the process than in the tool itself.",
      },
    ],
  },
  {
    title: "AI Lead Automation: An Illustrative Walkthrough",
    slug: "ai-lead-automation-guide",
    category: "AI",
    type: "Guide",
    level: "Beginner",
    description:
      "An illustrative walkthrough of how faster, automated lead follow-up can affect response time and conversion, with an example 7-step workflow.",
    coverImage: "/images/resources/ai-lead-automation.svg",
    previewImage: "/images/resources/ai-lead-automation-preview.svg",
    pdf: "/downloads/AI-Lead-Automation-Guide.pdf",
    pages: 8,
    fileSize: "3.8 MB",
    readingTime: 6,
    updatedAt: "2026-09-12",
    version: "1.0",
    publishedAt: "2026-09-12",
    keywords: [
      "lead automation",
      "lead follow-up",
      "AI assistant",
      "CRM automation",
      "sales response time",
    ],
    featured: false,
    relatedResources: ["ai-automation-troubleshooting-guide", "30-ai-prompts-business-owners"],
    overview:
      "Walks through why slow, inconsistent lead follow-up quietly costs businesses opportunities, then maps an example 7-step automated workflow — from website form to sales team notification — along with a hypothetical before/after comparison used for illustration.",
    learnings: [
      "Why the follow-up process, not lead volume, is often the real bottleneck",
      "A 7-step example lead follow-up workflow (form to CRM to booked meeting)",
      "The typical software roles in a lead-automation stack",
      "How to read illustrative before/after metrics critically",
      "A self-assessment checklist for whether automated follow-up is worth pursuing",
    ],
    audience: ["Business owners", "Sales teams", "Marketing agencies", "Service businesses"],
    whyItExists:
      "This resource exists to help business owners evaluate whether their own lead response times are costing them deals, using a worked example rather than abstract advice.",
    faqs: [
      {
        question: "Are the statistics in this guide from a real client?",
        answer:
          "No. The before/after numbers are explicitly presented as a hypothetical, illustrative example for educational purposes, not a documented case study.",
      },
      {
        question: "What workflow does this guide walk through?",
        answer:
          "A 7-step example: a website form submission, AI reading and qualifying the lead, a CRM update, a personalized email, meeting booking, and a sales team notification.",
      },
    ],
  },
  {
    title: "The Complete 4-Step SEO Framework",
    slug: "4-step-seo-framework-business-owners",
    category: "SEO",
    type: "Guide",
    level: "Beginner",
    description:
      "A no-jargon, 4-step framework for improving keyword clarity, on-page SEO, content, and internal linking — built for business owners, not developers.",
    coverImage: "/images/resources/seo-framework.svg",
    previewImage: "/images/resources/seo-framework-preview.svg",
    pdf: "/downloads/Complete-4-Step-SEO-Framework-For-Business-Owners.pdf",
    pages: 14,
    fileSize: "1.6 MB",
    readingTime: 10,
    updatedAt: "2026-09-12",
    version: "1.0",
    publishedAt: "2026-09-12",
    keywords: [
      "SEO",
      "keyword research",
      "on-page SEO",
      "content strategy",
      "internal linking",
      "SEO checklist",
    ],
    featured: true,
    relatedResources: [],
    overview:
      "Breaks SEO down into four steps any business owner can act on without a technical background: choosing the right keywords, getting the on-page basics right, writing genuinely helpful content, and linking pages together consistently. Includes a printable audit checklist, a list of common mistakes, and a 30-day action plan.",
    learnings: [
      "Keyword clarity and matching pages to search intent",
      "On-page SEO basics: titles, meta descriptions, URLs, headings, alt text, internal links",
      "Writing genuinely helpful content instead of keyword-stuffed copy",
      "Why internal linking and publishing consistency compound over time",
      "A free, printable SEO audit checklist",
      "6 common SEO mistakes and how to fix each one",
    ],
    audience: ["Business owners", "Marketing teams", "Non-technical founders"],
    whyItExists:
      "SEO advice online tends to be either too technical or too vague to act on. This framework exists to give business owners four concrete steps they can apply to their own website this month, without needing a developer.",
    faqs: [
      {
        question: "Do I need a technical background to use this?",
        answer:
          "No. The framework is explicitly designed for beginners, with no coding required.",
      },
      {
        question: "How long until I see SEO results?",
        answer:
          "The guide notes most websites see meaningful movement in 3–6 months, since SEO compounds rather than working overnight.",
      },
    ],
  },
  {
    title: "SaaS Security Pre-Launch Checklist",
    slug: "saas-security-checklist",
    category: "Development",
    type: "Checklist",
    level: "Intermediate",
    description:
      "A concise, printable 2-page defense-in-depth checklist for multi-tenant SaaS teams verifying access control, tenant isolation, data protection, monitoring, and compliance readiness before launch.",
    coverImage: "/images/resources/saas-security-checklist.svg",
    previewImage: "/images/resources/saas-security-checklist-preview.svg",
    pdf: "/downloads/SaaS-Security-Pre-Launch-Checklist.pdf",
    pages: 2,
    fileSize: "0.19 MB",
    readingTime: 5,
    updatedAt: "2026-12-22",
    version: "1.0",
    publishedAt: "2026-12-22",
    keywords: [
      "SaaS security checklist",
      "multi-tenant security",
      "pre-launch security",
      "tenant isolation",
      "PostgreSQL RLS",
      "API security",
    ],
    featured: false,
    relatedResources: [],
    overview:
      "A printable 2-page companion to the Aformix SaaS security guide. Controls are grouped into seven domains with P0/P1/P2 priority tiers, concrete verification steps, owner columns, a pre-launch sign-off block, and a clear general-guidance disclaimer.",
    learnings: [
      "Identity, authentication, session, and MFA launch blockers",
      "Multi-tenant isolation, RBAC, and PostgreSQL RLS verification",
      "API schema validation, injection/XSS defenses, CSP, and rate limiting",
      "Encryption, secrets management, TLS/HSTS, and backup restore drills",
      "Audit logging, monitoring alerts, and incident response readiness",
      "Compliance readiness habits and CI/CD release gates",
    ],
    audience: ["SaaS founders", "Engineering leads", "Full-stack developers", "DevOps & security owners"],
    whyItExists:
      "Security reviews often turn into sprawling documents nobody finishes before launch. This checklist condenses the highest-impact multi-tenant SaaS controls into two printable pages with concrete verification checks and sign-off fields.",
    faqs: [
      {
        question: "Does this checklist certify compliance with SOC 2, ISO 27001, GDPR, or HIPAA?",
        answer:
          "No. It provides general software engineering and operational readiness guidance only and does not constitute legal advice, a security certification, or a guarantee of regulatory compliance.",
      },
      {
        question: "How is it prioritized?",
        answer:
          "Items are tagged P0 (launch blockers to verify before go-live), P1 (high-priority defense and hardening), and P2 (monitoring, auditability, and readiness governance).",
      },
    ],
  },
  {
    title: "SaaS MVP Scope Worksheet",
    slug: "saas-mvp-scope-worksheet",
    category: "Development",
    type: "Template",
    level: "Beginner",
    description:
      "A free 2-page worksheet to define your user, problem, core workflow, features, risks and definition of done before writing code.",
    coverImage: "/images/resources/saas-mvp-scope-worksheet.svg",
    previewImage: "/images/resources/saas-mvp-scope-worksheet-preview.svg",
    pdf: "/downloads/SaaS-MVP-Scope-Worksheet.pdf",
    pages: 2,
    fileSize: "5 KB",
    readingTime: 5,
    updatedAt: "2026-12-26",
    version: "1.0",
    publishedAt: "2026-12-26",
    keywords: [
      "SaaS MVP scope worksheet",
      "MVP planning template",
      "SaaS MVP checklist",
      "product scoping",
      "core workflow",
      "definition of done",
    ],
    featured: false,
    relatedResources: ["saas-security-checklist"],
    relatedLinks: [
      {
        label: "Read: How to Scope a SaaS MVP",
        href: "/blog/how-to-scope-a-saas-mvp-before-writing-code",
        description:
          "Companion guide walking through how to fill out each section of the worksheet before writing code.",
      },
    ],
    overview:
      "A printable 2-page worksheet for SaaS founders and product teams to write down short, evidence-backed answers before development starts. It covers your primary user, problem statement, current workaround, demand evidence, core workflow, Must/Later/Never feature cuts, build/buy/skip decisions, top three risks, definition of done, success measures, and target launch date.",
    learnings: [
      "Defining one primary user and an observable problem statement",
      "Recording current workarounds and demand evidence (including evidence against)",
      "Mapping the core workflow step by step with data needed and failure points",
      "Sorting features into Must, Later, and Never around the core workflow",
      "Making explicit build, buy, or skip choices for login, payments, email, storage, analytics, and admin",
      "Capturing your top 3 risks, pilot definition of done, and success measures before estimating a launch date",
    ],
    audience: ["SaaS founders", "Product managers", "Indie hackers", "Engineering leads"],
    whyItExists:
      "Most MVPs stall because scope keeps expanding before anyone agrees on the core workflow or what counts as done. This worksheet puts the essential scoping decisions onto two printable pages so teams can align on evidence before writing code.",
    faqs: [
      {
        question: "Do I need to sign up to download the worksheet?",
        answer:
          "No. The PDF is free to download immediately with no signup required.",
      },
      {
        question: "What sections are included across the two pages?",
        answer:
          "Page 1 covers primary user, problem statement, current workaround, demand evidence (and evidence against), and core workflow. Page 2 covers Must/Later/Never feature scoping, build/buy/skip decisions, top 3 risks, definition of done, success measures, and target launch date.",
      },
    ],
  },
  {
    title: "SaaS Tenant Isolation Checklist",
    slug: "saas-tenant-isolation-checklist",
    category: "Development",
    type: "Checklist",
    level: "Intermediate",
    description:
      "A free 2-page checklist covering identity, queries, PostgreSQL RLS, files, caches, jobs, exports, admin access, testing and leak response.",
    coverImage: "/images/resources/saas-tenant-isolation-checklist.svg",
    previewImage: "/images/resources/saas-tenant-isolation-checklist-preview.svg",
    pdf: "/downloads/saas-tenant-isolation-checklist.pdf",
    pages: 2,
    fileSize: "25 KB",
    readingTime: 5,
    updatedAt: "2026-12-26",
    version: "1.0",
    publishedAt: "2026-12-26",
    keywords: [
      "SaaS tenant isolation checklist",
      "multi-tenant data isolation",
      "PostgreSQL RLS",
      "row-level security",
      "multi-tenant SaaS",
      "tenant isolation testing",
    ],
    featured: false,
    relatedResources: ["saas-security-checklist", "saas-mvp-scope-worksheet"],
    relatedLinks: [
      {
        label: "Read: How to Keep Customer Data Separate in a Multi-Tenant SaaS",
        href: "/blog/how-to-keep-customer-data-separate-in-a-multi-tenant-saas",
        description:
          "Companion guide explaining the isolation checks across identity, queries, PostgreSQL RLS, files, caches, jobs, and testing.",
      },
    ],
    overview:
      "A printable 2-page starting checklist for multi-tenant SaaS teams checking where tenant data could leak across the stack. Page 1 covers identity, queries, database rules (PostgreSQL), and files. Page 2 covers cache, search and jobs, exports and logs, admin access, testing on a separate test database, and what to do if you find a leak.",
    learnings: [
      "Deriving the tenant from a verified session and server-side membership check",
      "Scoping reads, writes, raw SQL, and related records by tenant ID",
      "Configuring PostgreSQL row-level security, restricted app roles, and transaction-local tenant settings",
      "Keeping file storage private with tenant ownership checks and short-lived signed links",
      "Scoping caches, search indexes, background jobs, webhooks, exports, logs, and support access",
      "Testing cross-tenant isolation with two test tenants and responding quickly if a leak is found",
    ],
    audience: ["SaaS founders", "Backend engineers", "Engineering leads", "Full-stack developers"],
    whyItExists:
      "Multi-tenant leaks rarely come from a single bug — they happen when one path (a background job, raw SQL query, export, cache key, or storage link) skips tenant scoping. This checklist puts the core checks onto two printable pages so teams can review every layer consistently.",
    faqs: [
      {
        question: "Do I need to sign up to download the checklist?",
        answer:
          "No. The PDF is free to download immediately with no signup required.",
      },
      {
        question: "Is this checklist a security audit?",
        answer:
          "No. It is a starting list, not a security audit — ticking every box does not prove your app is secure.",
      },
    ],
  },
  {
    title: "The Household Bills & Renewals Checklist",
    slug: "household-bills-renewals-checklist",
    category: "Household",
    type: "Checklist",
    level: "Beginner",
    description:
      "A printable 7-page A4 checklist to track monthly bills, yearly renewals, home maintenance, weekly reviews, responsibilities, and important household information.",
    seoTitle: "Free Household Bills & Renewals Checklist (PDF)",
    seoDescription:
      "Download a free printable checklist to track monthly bills, renewals, home maintenance and who handles each task.",
    coverImage: "/images/resources/household-bills-renewals-checklist.svg",
    previewImage: "/images/resources/household-bills-renewals-checklist-preview.svg",
    pdf: "/downloads/household-bills-renewals-checklist.pdf",
    pages: 7,
    fileSize: "0.67 MB",
    readingTime: 5,
    updatedAt: "2026-12-23",
    version: "1.0",
    publishedAt: "2026-12-23",
    keywords: [
      "household bills checklist",
      "renewals checklist",
      "printable household checklist",
      "home maintenance checklist",
      "weekly household review",
      "NYMBO",
    ],
    featured: false,
    relatedResources: [],
    relatedLinks: [
      {
        label: "Read: How to Keep Track of Household Bills and Renewals",
        href: "/blog/how-to-keep-track-of-household-bills-and-renewals-free-checklist",
        description:
          "Read the companion guide on setting up a simple system for recurring bills, renewals, and household tasks.",
      },
      {
        label: "NYMBO Private Beta (Android)",
        href: "/nymbo/beta",
        description:
          "NYMBO brings household bills, subscriptions, renewals, chores, and important dates together in one place.",
      },
    ],
    overview:
      "A printable 7-page A4 companion from NYMBO by Aformix to help households organize recurring commitments. It includes dedicated sheets for monthly bills and payments, yearly and occasional renewals, home maintenance, a 10-minute weekly review with a tracker, a reusable responsibilities table, and a quick-reference page for important household information.",
    learnings: [
      "Monthly bills & payments (electricity, gas, water, internet, mobile phone, rent or loan instalment, school or tuition fees, streaming subscriptions, and other recurring payments)",
      "Yearly & occasional renewals (insurance, vehicle registration and tax, domain, cloud storage, software subscriptions, warranties, identity documents, and other annual payments)",
      "Home maintenance (water filter replacement, air conditioner servicing, gas heater or geyser inspection, pest control, appliance maintenance, general home repairs, and other tasks)",
      "A 10-minute weekly review checklist and weekly review tracker table",
      "A reusable responsibilities sheet showing who handles each commitment, a backup person, reminder date, and status",
      "Quick-reference household information blocks for important contacts, service provider details, payment reference notes, upcoming renewals, and other reminders",
    ],
    audience: [
      "Households tracking recurring bills and renewals",
      "Couples and families sharing home responsibilities",
      "Anyone who prefers a printable A4 checklist",
    ],
    whyItExists:
      "Bills, annual renewals, and home maintenance tasks are easy to miss when they live across separate messages, receipts, and reminders. This checklist puts what is due, who handles it, and when to take action into seven printable pages you can review every week.",
    faqs: [
      {
        question: "What sections are included in the PDF?",
        answer:
          "The 7-page A4 PDF covers: a cover page, monthly bills & payments, yearly & occasional renewals, home maintenance, a 10-minute weekly review and tracker, a reusable responsibilities sheet (who handles what), and an important household information quick-reference page.",
      },
      {
        question: "Can I reuse the checklist for each month or when responsibilities change?",
        answer:
          "Yes. The monthly bills page includes a blank month field and blank extra rows, and the responsibilities page is designed to be printed fresh whenever responsibilities change.",
      },
    ],
  },
];

export function getAllResources() {
  return resources;
}

export function getResourceBySlug(slug: string) {
  return resources.find((resource) => resource.slug === slug);
}

export function getRelatedResources(slug: string) {
  const resource = getResourceBySlug(slug);
  if (!resource) return [];
  return resources.filter((item) => resource.relatedResources?.includes(item.slug));
}

export function getFilteredResources(category?: string) {
  if (!category || category === "All") {
    return resources;
  }

  return resources.filter((resource) => resource.category === category);
}

export function getResourceCategories() {
  return [
    "All",
    "SEO",
    "Web Design",
    "Development",
    "UI/UX",
    "WordPress",
    "AI",
    "Marketing",
    "Performance",
    "Accessibility",
    "Business Growth",
  ];
}

export function getFeaturedResources() {
  return resources
    .filter((resource) => resource.featured)
    .sort((a, b) => a.title.localeCompare(b.title));
}