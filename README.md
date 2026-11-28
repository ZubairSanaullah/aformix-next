# Aformix

**Building software. Solving problems. Creating products.**

[![Website](https://img.shields.io/badge/Website-aformix.com-11134D)](https://www.aformix.com)

Source code for the [Aformix](https://www.aformix.com) website.

Aformix is a technology company and software product studio focused on building digital products and engineering software solutions. We build our own software products and work with founders, startups, agencies, and businesses to turn ideas into reliable, scalable digital solutions.

## About Aformix

Aformix builds its own software products and also takes on client work: custom web development, WordPress development, SEO, and software and SaaS engineering.

Our work focuses on three core areas:

- **BUILD:** Custom web applications, software platforms, and SaaS products built from the ground up.
- **REBUILD:** Modernizing existing websites and applications through better architecture, performance, design, and functionality.
- **SCALE:** Supporting agencies and growing businesses with reliable engineering capacity and white-label development services.

Alongside client projects, Aformix develops and maintains its own software products, including:

- **Aforden:** Field service management software designed to bring field operations under control.
- **NYMBO:** A household commitments application for managing bills, renewals, shared tasks, important dates, and records.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | React framework and application architecture |
| React | Component-based user interface |
| TypeScript | Type safety and maintainable code |
| Tailwind CSS | Utility-first styling |
| Prisma | Database ORM and data access |
| Webpack | Production build tooling |
| Vercel | Hosting and deployment |

## Features

- Responsive website design
- Service and company information
- Product showcases
- Blog and content management
- SEO-focused page architecture
- Performance optimization
- Modern component-based architecture
- Contact and inquiry functionality

## Getting Started

The application lives in the `frontend/` directory.

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ZubairSanaullah/aformix-next.git
   ```

2. Move into the application directory:

   ```bash
   cd aformix-next/frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create your environment file from the template:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell, use `copy .env.example .env`.

   Fill in the values with your own credentials. Features that depend on external services (database, email, analytics) will not work until you provide them.

5. Generate the Prisma client:

   ```bash
   npx prisma generate
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
```

The build script runs Prisma Client generation followed by the Next.js production build using Webpack.

Start the production server:

```bash
npm run start
```

## Project Structure

```text
aformix-next/
└── frontend/
    ├── app/             # Next.js App Router routes and layouts
    ├── components/      # Reusable UI components
    ├── constants/       # Static data and configuration
    ├── context/         # React context providers
    ├── contexts/        # React context providers
    ├── features/        # Feature-specific modules
    ├── hooks/           # Custom React hooks
    ├── lib/             # Shared utilities and server-side logic
    ├── prisma/          # Prisma schema and database configuration
    ├── public/          # Static assets
    ├── scripts/         # Command-line scripts
    ├── styles/          # Global styles
    ├── types/           # TypeScript type definitions
    └── utils/           # Helper functions
```

*The structure may evolve as the project develops.*

## Deployment

The website is deployed on [Vercel](https://vercel.com).

Production: https://www.aformix.com

## License

This repository is public for reference and portfolio purposes. All rights reserved. Please do not copy, redistribute, or deploy this code, or reuse the Aformix name, branding, or content, without written permission.

## Company

**Aformix**

We build our own software products and engineer digital solutions for businesses, founders, and growing teams.

- Website: https://www.aformix.com
- Email: contact@aformix.com
- LinkedIn: https://www.linkedin.com/company/aformix/

---

**Built with purpose by Aformix.**
