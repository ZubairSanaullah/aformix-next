export default function ResourceCardSkeleton() {
  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] animate-pulse">
      <div className="aspect-[16/10] sm:aspect-[16/9] bg-[var(--color-surface-elevated)]" />

      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex gap-2">
          <div className="h-5 w-20 rounded-md bg-[var(--color-surface-elevated)]" />
          <div className="h-5 w-16 rounded-md bg-[var(--color-surface-elevated)]" />
        </div>

        <div className="h-6 w-3/4 rounded-md bg-[var(--color-surface-elevated)]" />

        <div className="space-y-2">
          <div className="h-3.5 rounded bg-[var(--color-surface-elevated)]" />
          <div className="h-3.5 w-5/6 rounded bg-[var(--color-surface-elevated)]" />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
          <div className="h-4 w-24 rounded bg-[var(--color-surface-elevated)]" />
          <div className="h-8 w-28 rounded-lg bg-[var(--color-surface-elevated)]" />
        </div>
      </div>
    </article>
  );
}