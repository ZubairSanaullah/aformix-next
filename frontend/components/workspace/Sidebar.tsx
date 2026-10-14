"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

import { workspaceNavigation } from "@/constants/workspace-navigation";

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  user?: {
    role?: string;
  };
}

export default function Sidebar({
  isOpen,
  isCollapsed,
  onClose,
  user,
}: SidebarProps) {
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        onClose();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [onClose]);

  const isItemActive = (href: string) => {
    if (href === "/workspace") {
      return pathname === href;
    }

    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`
          fixed
          inset-0
          z-40
          bg-slate-950/40
          backdrop-blur-[2px]
          transition-opacity
          duration-200
          lg:hidden
          ${isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
          }
        `}
      />

      <aside
        id="workspace-sidebar"
        className={`
          fixed
          inset-y-0
          left-0
          z-50
          flex
          flex-col
          border-r
          border-[var(--workspace-sidebar-border)]
          bg-[var(--workspace-sidebar-bg)]
          text-[var(--workspace-sidebar-text)]
          shadow-xl
          transition-[width,transform]
          duration-200
          ease-out

          ${isOpen
            ? "translate-x-0"
            : "-translate-x-full"
          }

          lg:static
          lg:translate-x-0

          ${isCollapsed
            ? "lg:w-[72px]"
            : "lg:w-[248px]"
          }

          w-[248px]
        `}
      >
        {/* Brand */}
        <div
          className={`
            flex
            h-[68px]
            shrink-0
            items-center
            border-b
            border-[var(--workspace-sidebar-border)]
            ${isCollapsed
              ? "justify-center px-3"
              : "justify-between px-4"
            }
          `}
        >
          {isCollapsed ? (
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5 p-1.5 transition-transform hover:scale-105">
              <Image
                src="/img/logo.png"
                alt="Aformix logo"
                width={24}
                height={36}
                className="h-6 w-auto object-contain"
                priority
              />
            </div>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5 p-1.5 shrink-0">
                <Image
                  src="/img/logo.png"
                  alt="Aformix logo"
                  width={24}
                  height={36}
                  className="h-6 w-auto object-contain"
                  priority
                />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-tight text-[var(--workspace-sidebar-text)]">
                  Aformix
                </p>

                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--workspace-sidebar-text-muted)]">
                  Workspace
                </p>
              </div>
            </div>
          )}

          {/* Mobile close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="
              rounded-lg
              p-1.5
              text-[var(--workspace-sidebar-text-muted)]
              transition-colors
              hover:bg-[var(--workspace-sidebar-hover-bg)]
              hover:text-[var(--workspace-sidebar-text)]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[var(--workspace-primary)]
              lg:hidden
            "
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="workspace-scrollbar flex-1 overflow-y-auto px-2.5 py-4">
          {workspaceNavigation.map((group) => {
            const visibleItems = group.items.filter(
              (item) => !("adminOnly" in item && item.adminOnly) || user?.role === "ADMIN"
            );

            if (visibleItems.length === 0) return null;

            return (
              <div key={group.title}>
                {!isCollapsed && (
                  <p className="mb-2 px-2.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--workspace-sidebar-heading)]">
                    {group.title}
                  </p>
                )}

                <ul className="space-y-0.5">
                  {visibleItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = isItemActive(item.href);

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          title={
                            isCollapsed
                              ? item.title
                              : undefined
                          }
                          onClick={onClose}
                          className={`
                            group
                            relative
                            flex
                            h-9
                            items-center
                            rounded-lg
                            text-xs
                            font-medium
                            transition-all
                            duration-150
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-[var(--workspace-primary)]

                            ${isCollapsed
                              ? "justify-center"
                              : "gap-2.5 px-2.5"
                            }

                            ${isActive
                              ? "bg-[var(--workspace-sidebar-active-bg)] text-[var(--workspace-sidebar-active-text)] font-semibold shadow-sm border border-[var(--workspace-primary)]/30"
                              : "text-[var(--workspace-sidebar-text-muted)] hover:bg-[var(--workspace-sidebar-hover-bg)] hover:text-[var(--workspace-sidebar-text)]"
                            }
                          `}
                        >
                          {isActive && isCollapsed && (
                            <span
                              className="
                                absolute
                                left-0
                                h-4
                                w-0.5
                                rounded-r-full
                                bg-[var(--workspace-primary)]
                              "
                            />
                          )}

                          <Icon
                            className={`
                              h-[16px]
                              w-[16px]
                              shrink-0
                              transition-transform
                              duration-150
                              ${!isActive
                                ? "group-hover:scale-105 text-[var(--workspace-sidebar-text-muted)] group-hover:text-[var(--workspace-sidebar-text)]"
                                : "text-[var(--workspace-sidebar-active-text)]"
                              }
                            `}
                            strokeWidth={
                              isActive
                                ? 2
                                : 1.8
                            }
                          />

                          {!isCollapsed && (
                            <span className="truncate">
                              {item.title}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div
          className={`
            shrink-0
            border-t
            border-[var(--workspace-sidebar-border)]
            p-2.5
            ${isCollapsed
              ? "flex justify-center"
              : ""
            }
          `}
        >
          <div
            className={`
              flex
              items-center
              rounded-lg
              bg-[var(--workspace-sidebar-badge-bg)]
              border
              border-[var(--workspace-sidebar-border)]
              ${isCollapsed
                ? "h-9 w-9 justify-center"
                : "gap-2.5 px-2.5 py-2"
              }
            `}
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white shadow-xs p-1">
              <Image
                src="/img/logo.png"
                alt="Aformix"
                width={14}
                height={22}
                className="h-4 w-auto object-contain"
              />
            </div>

            {!isCollapsed && (
              <div className="min-w-0">
                <p className="truncate text-[10px] font-semibold text-[var(--workspace-sidebar-text)]">
                  Aformix Workspace
                </p>

                <p className="truncate text-[9px] text-[var(--workspace-sidebar-text-muted)]">
                  Business OS
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}