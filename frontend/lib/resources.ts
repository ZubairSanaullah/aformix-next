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
    title: "AI Lead Automation Case Study & Implementation Blueprint",
    slug: "ai-lead-automation-guide",
    category: "AI",
    type: "Case Study",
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