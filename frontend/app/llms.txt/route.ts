export const dynamic = "force-static";

const LLMS_CONTENT = `# Aformix

> Aformix builds its own software products and also takes on client work: custom web development, WordPress development, SEO, and software and SaaS engineering.

## Products

- [NYMBO](https://www.aformix.com/nymbo): NYMBO helps households organise shared tasks, bills, renewals, reminders and documents in one place. Private beta on Android: apply for the first 10 testers.
- [NYMBO Private Beta](https://www.aformix.com/nymbo/beta): Private beta program for NYMBO, onboarding an initial cohort of 10 testers via manual review.
- [Aforden](https://www.aformix.com/products/aforden): Browser-based field service management software in private beta; most functionality is still in development.
- [Products Overview](https://www.aformix.com/products): Directory of software products, platforms, and internal tools built and operated by Aformix.

## Company & Services

- [About](https://www.aformix.com/about): About Aformix, its products and its client services.
- [Services](https://www.aformix.com/services): Custom web application development, WordPress development, SEO, and SaaS engineering services.
- [Contact](https://www.aformix.com/contact): Contact Aformix at contact@aformix.com.

## Engineering & Architecture Articles

- [SaaS Architecture Best Practices: Patterns for Scalable Multi-Tenant Systems](https://www.aformix.com/blog/saas-architecture-best-practices): Multi-tenant architecture strategies covering database isolation, tenant routing, and infrastructure scaling.
- [Mastering React Performance Optimization: A Measurement-First Engineering Guide](https://www.aformix.com/blog/react-performance-optimization): Practical performance optimization techniques focused on profiling, render hygiene, and bundle management.
- [SaaS Application Security Checklist: Identity, Tenant Isolation, and Defense-in-Depth](https://www.aformix.com/blog/saas-security-checklist): Engineering checklist for securing multi-tenant web applications and authentication workflows.
- [SEO Strategy for Enterprise SaaS: Search Intent, Technical Foundations, and Conversion](https://www.aformix.com/blog/seo-strategy-saas): Search architecture principles for complex software platforms and technical documentation.
- [Cross-Platform Mobile Development with React Native: Architecture, Navigation, and Native Trade-offs](https://www.aformix.com/blog/react-native-mobile-development): Architectural patterns and native interface trade-offs when delivering cross-platform mobile apps.
- [API Design Principles for Modern Web Applications: REST Semantics, Error Handling, and Idempotency](https://www.aformix.com/blog/api-design-principles): RESTful API conventions covering HTTP semantics, structured error payloads, and idempotent operations.
- [TypeScript Best Practices for Large-Scale Applications](https://www.aformix.com/blog/typescript-best-practices): Advanced TypeScript patterns for maintaining type safety, modular boundaries, and scalable codebases.
- [Cloud-Native Architecture with Kubernetes: Workload Design, Resilience, and Operational Trade-Offs](https://www.aformix.com/blog/kubernetes-cloud-native): Principles for architecting containerized services and deployment resilience in cloud environments.
`;

export function GET(): Response {
  return new Response(LLMS_CONTENT, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
