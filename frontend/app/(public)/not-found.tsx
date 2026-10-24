import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PublicNotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24 text-center">
      <div className="max-w-md mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-bold bg-[#009FA8]/10 text-[#009FA8] border border-[#009FA8]/20 mb-4">
          404 Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)] mb-4 font-outfit">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[var(--color-text-muted)] mb-8 leading-relaxed">
          The article or page you are looking for does not exist, has been removed, or is not yet published.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] transition-colors shadow-sm"
          >
            <ArrowLeft size={16} />
            <span>Back to Blog</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors border border-[var(--color-border)]"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
