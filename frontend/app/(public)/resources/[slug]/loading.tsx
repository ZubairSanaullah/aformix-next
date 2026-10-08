export default function Loading() {
  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] pb-20 pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-8">
          <div className="h-6 w-48 rounded bg-[var(--color-surface-elevated)]" />
          <div className="aspect-[16/9] rounded-2xl sm:rounded-3xl bg-[var(--color-surface-elevated)]" />
          <div className="h-10 w-2/3 rounded-xl bg-[var(--color-surface-elevated)]" />
          <div className="space-y-3">
            <div className="h-4 rounded bg-[var(--color-surface-elevated)]" />
            <div className="h-4 w-5/6 rounded bg-[var(--color-surface-elevated)]" />
            <div className="h-4 w-3/4 rounded bg-[var(--color-surface-elevated)]" />
          </div>
        </div>
      </div>
    </div>
  );
}