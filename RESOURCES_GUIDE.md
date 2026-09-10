# Aformix Resources System — Operational & Admin Guide

> **Audience:** Aformix Administrator & Content Owner  
> **Source of Truth:** Active codebase (`frontend/lib/resources.ts`, `frontend/types/resource.ts`, `frontend/app/(public)/resources/`)  
> **Last Verified:** September 2026

---

## 1. Executive Summary & Core Concept

The **Resources section** on Aformix (`https://aformix.com/resources`) is a high-conversion content distribution engine. It was built specifically to host free lead magnets—such as checklists, guides, prompt packs, and frameworks—designed to support **content marketing and Instagram DM automation** (e.g., ManyChat flows).

### Key Architectural Fact
**Resources do NOT use a database (Prisma) or a GUI admin form in the `/workspace` dashboard.**  
Instead, Resources are powered by a **code-first, static data store** (`frontend/lib/resources.ts`) typed via TypeScript (`frontend/types/resource.ts`) and pre-rendered at build time with Next.js Static Site Generation (SSG).

To publish or update a resource, you edit `frontend/lib/resources.ts`, add the asset files to `frontend/public/`, and deploy via Git.

---

## 2. When To Use Resources

Use the Resources system when you want to:
1. **Drive Instagram DM Automation:** Post an Instagram Reel or Carousel with a CTA like *"Comment CHECKLIST to get our free Website Launch Guide"*, and have your DM bot send a direct link to `https://aformix.com/resources/website-launch-checklist`.
2. **Distribute Lead Magnets:** Offer free, downloadable PDF guides that demonstrate Aformix’s engineering and design expertise.
3. **Capture High-Intent Leads:** Every resource detail page features a built-in "Book Consultation" CTA linked directly to Calendly (`https://calendly.com/aformixtech/30min`) and internal links to `/services`.
4. **Boost Organic Search (SEO):** Generate indexable pages with pre-configured JSON-LD structured data (`Article`, `BreadcrumbList`, and `FAQPage`).

---

## 3. How The System Works (Architecture)

```
[Admin / Content Creator]
   │
   ├── 1. Places PDF in ────────────► frontend/public/downloads/<slug>.pdf
   ├── 2. Places Images in ─────────► frontend/public/images/resources/<slug>.svg (.png/.webp)
   ├── 3. Adds Resource Object to ──► frontend/lib/resources.ts
   └── 4. Adds Slug to ─────────────► frontend/app/(public)/resources/[slug]/page.tsx (generateStaticParams)
   │
[Git Commit & Push]
   │
[Next.js SSG Build]
   │
   ├── Generates /resources (Filterable Catalog & Search)
   ├── Generates /resources/[slug] (Individual Landing Pages)
   └── Generates /downloads (Direct Download Index)
   │
[Visitor / Instagram Lead]
   │
   ├── Views Page ──► Fires GA4 Event: "resource_view"
   ├── Clicks PDF ──► Fires GA4 Event: "resource_download"
   └── Clicks CTA ──► Fires GA4 Event: "consultation_click" (Calendly)
```

---

## 4. How To Create & Publish A Resource (Step-by-Step)

Because there is no web form in `/workspace`, publishing a new resource follows this straightforward 5-step engineering workflow:

### Step 1: Prepare Your Assets
1. **Downloadable PDF:** Name it cleanly matching your slug (e.g., `website-launch-checklist.pdf`).
2. **Cover Image / Banner:** 16:9 illustration or graphic (e.g., `website-launch-checklist.svg` or `.webp`).
3. **Preview Image:** 3:4 page preview screenshot (e.g., `website-launch-checklist-preview.webp`).

### Step 2: Place Files in `public/`
- Copy your PDF into:  
  `frontend/public/downloads/website-launch-checklist.pdf`
- Copy your images into:  
  `frontend/public/images/resources/website-launch-checklist.svg`  
  `frontend/public/images/resources/website-launch-checklist-preview.webp`

*(Alternative: You may also host PDFs or images remotely on Supabase Storage or an external CDN and provide the full `https://...` URL).*

### Step 3: Define the Resource in `frontend/lib/resources.ts`
Open `frontend/lib/resources.ts` and append your new resource object to the `resources` array:

```typescript
{
  title: "Website Launch Checklist",
  slug: "website-launch-checklist",
  category: "Web Design",
  type: "Checklist",
  level: "Beginner",
  description: "A comprehensive pre-flight checklist covering SEO, performance, responsiveness, and security before taking your website live.",
  coverImage: "/images/resources/website-launch-checklist.svg",
  previewImage: "/images/resources/website-launch-checklist-preview.webp",
  pdf: "/downloads/website-launch-checklist.pdf",
  pages: 12,
  fileSize: "1.4 MB",
  readingTime: 6,
  updatedAt: "2026-09-10",
  version: "1.0",
  publishedAt: "2026-09-10",
  keywords: ["website launch", "checklist", "web design", "QA testing", "deployment"],
  featured: true,
  relatedResources: ["landing-page-checklist", "technical-seo", "website-audit"],
  overview: "Launching a modern website involves dozens of moving parts. This checklist provides a reliable, repeatable verification system to ensure your site is fast, accessible, secure, and ready to convert on Day 1.",
  learnings: [
    "Domain & DNS Setup",
    "Cross-Browser Testing",
    "Mobile Responsiveness",
    "Form & Lead Capture Validation",
    "Analytics & Tracking Verification",
    "SEO Meta & Open Graph Tags",
  ],
  audience: ["Founders", "Web Designers", "Marketing Teams", "Developers"],
  whyItExists: "Aformix created this checklist because preventable launch bugs cost agencies and founders credibility. Following this protocol guarantees nothing critical slips through.",
  faqs: [
    {
      question: "Is this checklist applicable to WordPress or custom web apps?",
      answer: "Yes, it covers universal launch criteria applicable to Next.js, WordPress, Shopify, and custom web applications.",
    },
  ],
},
```

### Step 4: Register the Slug in `generateStaticParams()`
Open `frontend/app/(public)/resources/[slug]/page.tsx`. Locate `generateStaticParams()` around line 47 and add your slug to the array:

```typescript
export async function generateStaticParams() {
  return [
    { slug: "seo-framework" },
    { slug: "chatgpt-prompts" },
    { slug: "landing-page-checklist" },
    { slug: "website-audit" },
    { slug: "ux-checklist" },
    { slug: "local-seo" },
    { slug: "technical-seo" },
    { slug: "ai-productivity" },
    { slug: "wordpress-guide" },
    { slug: "website-launch-checklist" }, // <--- Add your new slug here
  ];
}
```

### Step 5: Verify & Deploy
Run local verification:
```bash
npm run dev
```
Open `http://localhost:3000/resources/website-launch-checklist` in your browser. Verify the text, image, and PDF download button. Then commit and push to Git:
```bash
git add frontend/public/ frontend/lib/resources.ts frontend/app/\(public\)/resources/\[slug\]/page.tsx
git commit -m "feat(resources): publish Website Launch Checklist lead magnet"
git push origin main
```
Your hosting platform (e.g. Vercel) will build and deploy the page immediately.

---

## 5. Every Resource Field Explained

All fields are defined in `frontend/types/resource.ts`. Every field below is strictly validated by TypeScript:

| Field Name | Type | Required? | Example | Description & Where It Appears |
| :--- | :--- | :---: | :--- | :--- |
| `title` | `string` | **Yes** | `"Website Launch Checklist"` | The primary headline. Displays on catalog cards, detail page H1, page `<title>`, and Schema.org metadata. |
| `slug` | `string` | **Yes** | `"website-launch-checklist"` | The URL path identifier. Determines the URL: `/resources/[slug]`. Must be URL-safe (lowercase, hyphens). |
| `category` | `string` | **Yes** | `"Web Design"` | Category filter tag. Must match one of the categories in `getResourceCategories()` (see Section 8). |
| `type` | `ResourceType` | **Yes** | `"Checklist"` | Format type. Must be one of: `"Guide"`, `"Checklist"`, `"Template"`, `"Case Study"`, `"Toolkit"`, `"Prompt Pack"`. Appears as pill badge. |
| `level` | `ResourceLevel` | **Yes** | `"Beginner"` | Difficulty tier. Must be one of: `"Beginner"`, `"Intermediate"`, `"Advanced"`. Appears on card badge and info card. |
| `description` | `string` | **Yes** | `"A comprehensive pre-flight checklist..."` | Short summary (1–2 sentences). Displays on listing cards, detail hero banner, and `<meta name="description">`. |
| `overview` | `string` | **Yes** | `"Launching a modern website involves..."` | In-depth description of the content. Displays inside the "Overview" GlassCard on the detail page. |
| `whyItExists` | `string` | **Yes** | `"Aformix created this checklist because..."` | The agency rationale and problem statement. Displays under the "Why this resource exists" section. |
| `coverImage` | `string` | **Yes** | `"/images/resources/seo-framework.svg"` | Header banner and catalog card thumbnail. Supports local paths (`/images/...`) or remote URLs. |
| `previewImage` | `string` | **Yes** | `"/images/resources/seo-framework.webp"` | Sneak-peek graphic. Displays in the `PDFPreview` section with an "Open Preview" overlay button. |
| `socialImage` | `string` | *Optional* | `"/images/resources/seo-og.png"` | Optional custom social share image. Falls back to `coverImage` in JSON-LD if omitted. |
| `pdf` | `string` | **Yes** | `"/downloads/website-audit.pdf"` | Direct link to the asset. Can be local (`/downloads/...`) or remote URL. Bound to all download buttons. |
| `pages` | `number` | **Yes** | `12` | Total page count. Displays on card metadata, mobile bar, and sidebar stat rows. |
| `fileSize` | `string` | **Yes** | `"1.4 MB"` | Human-readable file size string. Displays on download buttons, mobile bar, and in GA4 download events. |
| `readingTime` | `number` | **Yes** | `6` | Estimated reading/completion time in minutes. Displays in metadata rows. |
| `publishedAt` | `string` | **Yes** | `"2026-09-10"` | ISO Date string (`YYYY-MM-DD`). Used for date sorting and Schema.org `datePublished`. |
| `updatedAt` | `string` | **Yes** | `"2026-09-10"` | ISO Date string (`YYYY-MM-DD`). Displays on detail page ("Updated YYYY-MM-DD") and Schema.org `dateModified`. |
| `version` | `string` | **Yes** | `"1.0"` | Version indicator. Displays in the "Download this resource" metadata card. |
| `featured` | `boolean` | **Yes** | `true` | When `true`, displays a `★ Featured` badge on the card and includes it in the top featured carousel. |
| `keywords` | `string[]` | **Yes** | `["SEO", "launch"]` | Array of search terms. Powers the client-side search bar and populates `<meta name="keywords">`. |
| `audience` | `string[]` | **Yes** | `["Founders", "Agencies"]` | Target reader roles. Rendered as checkmarked bullet points under "Who this is for". Searchable. |
| `learnings` | `string[]` | **Yes** | `["Mobile QA", "DNS"]` | Key skills/takeaways. Rendered in the "What you'll learn" 2-column grid. Searchable. |
| `relatedResources` | `string[]` | **Yes** | `["seo-framework"]` | Array of slugs for related guides displayed at the bottom of the detail page. |
| `faqs` | `ResourceFAQ[]` | *Optional* | `[{ question: "...", answer: "..." }]` | Optional Q&A list. Renders FAQ accordion cards and automatically injects Schema.org `FAQPage` JSON-LD. |

---

## 6. How Images Work

### 1. File Locations
- Standard storage folder: `frontend/public/images/resources/`
- In code, reference the path relative to the `public/` directory:  
  `coverImage: "/images/resources/my-guide.svg"`

### 2. Supported Formats & Dimensions
- **Supported Formats:** SVG, WebP, PNG, JPG.
- **Cover Image Aspect Ratio:** 16:9 on desktop detail banner (`lg:aspect-[16/9]`), 16:10 or 4:3 on catalog cards. Recommended resolution: **1200 × 675 px** or **1200 × 630 px**.
- **Preview Image Aspect Ratio:** 3:4 (vertical page ratio) or 4:3. Recommended resolution: **800 × 1066 px** (representing a clean snapshot of page 1 of your PDF).

### 3. Using Remote Images
If you prefer not to commit images into Git, you can host them remotely. Allowed remote image domains configured in `frontend/next.config.ts` are:
- Supabase Storage: `mtigyvdozzacbyzldcoe.supabase.co`
- Unsplash: `images.unsplash.com`
- SimpleIcons: `cdn.simpleicons.org`

---

## 7. How Downloadable Files (PDFs) Work

### 1. Storage Location
- Default local folder: `frontend/public/downloads/`
- Referenced in code as:  
  `pdf: "/downloads/my-resource.pdf"`

### 2. Delivery & Access
- **Access:** Public and ungated. There is no login requirement or paywall.
- **Browser Behavior:** Download buttons are built using `<Link href={resource.pdf} target="_blank" rel="noopener noreferrer">`. When clicked, modern browsers open the PDF directly in a dedicated viewer tab where users can read or save the file locally.
- **Analytics:** Clicking the download button automatically logs a Google Analytics event (`resource_download`).
- **External Hosting:** You can set `pdf` to an external URL (e.g. `https://your-bucket.supabase.co/storage/v1/object/public/guides/checklist.pdf` or Google Drive direct link) if your file exceeds Git size limits.

---

## 8. Supported Categories & Resource Types

### Valid Categories
Defined in `getResourceCategories()` in `frontend/lib/resources.ts`:
- `SEO`
- `Web Design`
- `Development`
- `UI/UX`
- `WordPress`
- `AI`
- `Marketing`
- `Performance`
- `Accessibility`
- `Business Growth`

*(If you need a new category, add it to the array in `getResourceCategories()` in `frontend/lib/resources.ts`).*

### Valid Resource Types
Defined in `frontend/types/resource.ts`:
- `Guide` (Deep-dive educational guides)
- `Checklist` (Quick pre-flight QA & audit checklists — **best for Instagram lead magnets**)
- `Template` (Spreadsheets, wireframe structures, Figma kits)
- `Case Study` (Analysis of real client implementations)
- `Toolkit` (Bundles of tools, scripts, or workflows)
- `Prompt Pack` (Curated AI/ChatGPT prompt libraries)

---

## 9. Instagram DM Automation Strategy & Workflow

The Resources section was architected to act as the landing destination for Instagram DM automations (e.g. ManyChat, Ingage, or native IG automations).

### Recommended Funnel Flow
```
Instagram Reel / Carousel
  │  (Hook: "10 Costly Mistakes Founders Make Before Launching")
  │  (CTA: "Comment LAUNCH to get our free 12-page QA checklist")
  ▼
User comments "LAUNCH"
  ▼
ManyChat Automation Triggers
  │  (Sends instant direct message)
  │  "Hey! Here is your free Website Launch Checklist from Aformix:
  │   https://aformix.com/resources/website-launch-checklist"
  ▼
User Clicks Link & Opens Aformix Resource Page
  │  1. Sees premium Aformix branding (Dark/Mint UI).
  │  2. Browses the PDF Preview and table of contents.
  │  3. Clicks "Download Free PDF" (Fires GA4 tracking).
  │  4. Sees "Need help implementing this? Let's build together" banner.
  │  5. Clicks "Book Consultation" (Opens Calendly booking).
  ▼
High-Intent Qualified Client Acquired
```

### Why Send the `/resources/[slug]` Link Instead of Raw PDF?
Always send `https://aformix.com/resources/<slug>` in your Instagram DM rather than `https://aformix.com/downloads/<slug>.pdf`:
1. **Brand Exposure:** Users experience your high-end agency design and credibility.
2. **Upsell Opportunities:** Visitors see the "Book Consultation" button and other related guides.
3. **Analytics Tracking:** Page views, time on page, and download conversions are tracked in Google Analytics.

---

## 10. Concrete Example: Publishing "Website Launch Checklist"

Here is an end-to-end walkthrough for creating an Instagram lead magnet:

1. **Create the PDF:** Design your 12-page checklist and export it as `website-launch-checklist.pdf` (under 3 MB).
2. **Create the Cover Banner:** Export a 1200×675 SVG or WebP file as `website-launch-checklist.svg`.
3. **Create the Preview:** Screenshot page 1 of your PDF and save as `website-launch-checklist-preview.webp`.
4. **Copy Files to Repository:**
   - Copy PDF to `frontend/public/downloads/website-launch-checklist.pdf`
   - Copy images to `frontend/public/images/resources/website-launch-checklist.svg` and `website-launch-checklist-preview.webp`
5. **Add Record to `frontend/lib/resources.ts`:**
   - Set `slug: "website-launch-checklist"`
   - Set `category: "Web Design"`, `type: "Checklist"`, `level: "Beginner"`
   - Set `featured: true`
6. **Register Slug in `frontend/app/(public)/resources/[slug]/page.tsx`:**
   - Add `{ slug: "website-launch-checklist" }` to `generateStaticParams()`.
7. **Deploy:** `git commit` and `git push origin main`.
8. **Final URLs:**
   - **Public Page:** `https://aformix.com/resources/website-launch-checklist`
   - **Direct PDF:** `https://aformix.com/downloads/website-launch-checklist.pdf`
9. **Configure ManyChat:** Paste `https://aformix.com/resources/website-launch-checklist` into your DM response node.

---

## 11. SEO & Metadata Capabilities

Every resource automatically receives full enterprise-grade SEO treatment:

1. **Title & Meta Description:**
   - Title: `<title> | Aformix Resources`
   - Description: Automatically populated from `resource.description`.
2. **Canonical URL:** Automatically constructed as `https://www.aformix.com/resources/<slug>`.
3. **Schema.org Structured Data (JSON-LD):** Injected directly into the `<head>`:
   - **Article Schema:** Declares headline, description, author (`Aformix`), publisher, dates, and cover image.
   - **BreadcrumbList Schema:** `Home > Resources > [Resource Title]`.
   - **FAQPage Schema:** Automatically generated whenever the `faqs` field is populated!
4. **Open Graph & Twitter Cards:** Configured with `summary_large_image` via `generateSEO()`.

> [!NOTE]
> **Sitemap Notice:** The current `frontend/app/sitemap.ts` file dynamically pulls knowledge base articles via `getKbSitemapEntries()`. If you want resources to appear in `sitemap.xml`, you can import `getAllResources` from `@/lib/resources` in `sitemap.ts` and add them to the returned sitemap array.

---

## 12. Analytics & Event Tracking

The resources module is pre-wired with Google Analytics 4 (`window.gtag`) via `frontend/lib/analytics.ts`:

| Event Name | Trigger Location | Payload Parameters |
| :--- | :--- | :--- |
| `resource_view` | `ResourceAnalytics.tsx` (Fires on detail page mount) | `resource_title`, `resource_slug`, `category` |
| `resource_download` | `DownloadCard.tsx` (Fires when desktop download is clicked) | `resource_title`, `resource_slug`, `category`, `file_size`, `file_type: "pdf"` |
| `resource_download_mobile_bottom` | `MobileResourceBottomBar.tsx` (Fires on mobile download button) | `resource_title`, `resource_slug`, `category`, `file_type: "pdf"` |
| `consultation_click` | `AnalyticsLink.tsx` (Fires when "Book Consultation" is clicked) | `location: "resource_page"`, `resource_title`, `resource_slug` |

*(Note: PostHog event tracking is not currently wired to the resources UI; all events currently route through GA4).*

---

## 13. Managing Dummy / Sample Data

The repository includes 9 initial sample resources defined in `frontend/lib/resources.ts`:
1. `seo-framework`
2. `chatgpt-prompts`
3. `landing-page-checklist`
4. `website-audit`
5. `ux-checklist`
6. `local-seo`
7. `technical-seo`
8. `ai-productivity`
9. `wordpress-guide`

### Safe Replacement Procedure:
- **Do not delete everything at once** if you still want the `/resources` catalog to look full while you create your actual lead magnets.
- **To replace a sample resource:** Simply change its title, description, and asset paths in `frontend/lib/resources.ts`, and place your real PDF into `frontend/public/downloads/`.
- **To delete an unwanted sample resource:**
  1. Delete its object block from `frontend/lib/resources.ts`.
  2. Remove its slug from `generateStaticParams()` in `frontend/app/(public)/resources/[slug]/page.tsx`.
  3. Remove any references to its slug from the `relatedResources` array of other resources.
  4. Run `npm run build` to confirm static generation passes with zero broken links.

---

## 14. Troubleshooting Common Issues

### Issue 1: "Download PDF button returns 404"
- **Cause:** The PDF file path specified in `pdf: "/downloads/my-file.pdf"` does not exist in `frontend/public/downloads/`.
- **Fix:** Verify the exact filename in `frontend/public/downloads/` matches the string in `resources.ts` (case-sensitive on production Linux/Vercel servers).

### Issue 2: "New resource returns 404 or fails build"
- **Cause:** You added the item to `resources.ts`, but omitted its slug from `generateStaticParams()` in `frontend/app/(public)/resources/[slug]/page.tsx`.
- **Fix:** Add `{ slug: "your-slug" }` to `generateStaticParams()`.

### Issue 3: "Cover image fails to load or shows broken icon"
- **Cause:** The image path is incorrect, or an external remote URL is used from a domain not whitelisted in `next.config.ts`.
- **Fix:** If using local images, verify file exists in `frontend/public/images/resources/`. If using a remote URL, ensure the domain is listed under `images.remotePatterns` in `next.config.ts`.

### Issue 4: "Search bar doesn't find my resource"
- **Cause:** The search query searches `title`, `category`, `description`, `type`, `level`, `keywords`, `audience`, and `learnings`.
- **Fix:** Add relevant terms to the `keywords` array of your resource in `frontend/lib/resources.ts`.

---

## 15. Quick Reference & Pre-Flight Checklist

Before launching an Instagram campaign, run through this pre-flight checklist:

```markdown
[ ] PDF placed in `frontend/public/downloads/<slug>.pdf`
[ ] Cover image placed in `frontend/public/images/resources/<slug>.svg` (or `.webp`)
[ ] Preview image placed in `frontend/public/images/resources/<slug>-preview.webp`
[ ] Resource added to `resources` array in `frontend/lib/resources.ts`
[ ] Slug added to `generateStaticParams()` in `frontend/app/(public)/resources/[slug]/page.tsx`
[ ] Local check: `npm run dev` -> open `http://localhost:3000/resources/<slug>`
[ ] Click "Download Free PDF" locally to verify file opens
[ ] Check mobile view (bottom action bar renders properly)
[ ] Build test passed: `npm run build` exits with code 0
[ ] Committed and pushed to `main`
[ ] Live test on `https://aformix.com/resources/<slug>`
[ ] URL pasted into ManyChat / Instagram DM automation
```

---
*For questions or future feature requests regarding Resources (e.g. building a GUI editor inside `/workspace`), reference the core architecture in `frontend/lib/resources.ts` and `frontend/app/(public)/resources/`.*
