import {
  BookOpen,
  FolderOpen,
  Download,
  RefreshCw,
} from "lucide-react";

interface ResourceStatsProps {
  totalResources: number;
  totalCategories: number;
}

export default function ResourceStats({
  totalResources,
  totalCategories,
}: ResourceStatsProps) {
  const stats = [
    {
      icon: BookOpen,
      label: "Resources",
      value: `${totalResources}+`,
      caption: "In library",
    },
    {
      icon: FolderOpen,
      label: "Categories",
      value: totalCategories,
      caption: "Topics covered",
    },
    {
      icon: Download,
      label: "Free Downloads",
      value: "100%",
      caption: "Instant access",
    },
    {
      icon: RefreshCw,
      label: "Updated",
      value: "Monthly",
      caption: "Active maintenance",
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 font-outfit">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#009FA8]/50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#009FA8]/15 text-[#009FA8] border border-[#009FA8]/25 sm:h-12 sm:w-12">
              <Icon size={20} />
            </div>

            <h3 className="mt-4 text-2xl font-extrabold text-[var(--color-text)] sm:text-3xl">
              {stat.value}
            </h3>

            <p className="mt-1 text-xs sm:text-sm font-semibold text-[var(--color-text)]">
              {stat.label}
            </p>

            <p className="text-[11px] text-[var(--color-text-muted)]">
              {stat.caption}
            </p>
          </div>
        );
      })}
    </section>
  );
}