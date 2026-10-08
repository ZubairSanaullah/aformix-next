import { BookOpen, CalendarDays, Clock3, FileText, FolderOpen, Sparkles, Tag } from "lucide-react";
import type { Resource } from "@/types/resource";
import { formatDate } from "@/utils/format-date";

interface ResourceInfoCardProps {
  resource: Resource;
}

export default function ResourceInfoCard({ resource }: ResourceInfoCardProps) {
  const items = [
    {
      id: "type",
      icon: <Tag size={16} className="text-[#009FA8]" />,
      label: "Type",
      value: resource.type,
    },
    {
      id: "level",
      icon: <Sparkles size={16} className="text-[#009FA8]" />,
      label: "Level",
      value: resource.level,
    },
    {
      id: "pages",
      icon: <FileText size={16} className="text-[#009FA8]" />,
      label: "Pages",
      value: `${resource.pages} Pages`,
    },
    {
      id: "reading-time",
      icon: <Clock3 size={16} className="text-[#009FA8]" />,
      label: "Reading Time",
      value: `${resource.readingTime} min`,
    },
    {
      id: "file-size",
      icon: <FolderOpen size={16} className="text-[#009FA8]" />,
      label: "File Size",
      value: resource.fileSize,
    },
    {
      id: "version",
      icon: <BookOpen size={16} className="text-[#009FA8]" />,
      label: "Version",
      value: resource.version,
    },
    {
      id: "updated",
      icon: <CalendarDays size={16} className="text-[#009FA8]" />,
      label: "Updated",
      value: formatDate(resource.updatedAt),
    },
  ];

  return (
    <div className="resource-detail-section mb-6 sm:mb-8 font-outfit">
      <div className="mb-6">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#009FA8]">
          DOCUMENT SPECIFICATIONS
        </span>
        <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] tracking-tight mt-1">
          Resource Details
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[var(--color-text-muted)]">
          Core technical and content specifications for this release.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-3.5 sm:p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/60 transition-all duration-200 hover:border-[#009FA8]/40"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-[#009FA8]/10 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--color-text-muted)] truncate">
                {item.label}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-extrabold text-[var(--color-text)] truncate">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}