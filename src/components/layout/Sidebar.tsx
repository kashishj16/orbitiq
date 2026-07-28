"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Satellite, AlertTriangle, GitCommitHorizontal, OrbitIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/fleet", label: "Satellite Fleet", icon: Satellite },
  { href: "/alerts", label: "Alerts", icon: AlertTriangle },
  { href: "/timeline", label: "Mission Timeline", icon: GitCommitHorizontal },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-20 flex h-screen w-60 flex-col border-r border-line bg-surface">
      <div className="flex items-center gap-2 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-ink text-white">
          <OrbitIcon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold leading-none text-ink">OrbitIQ</p>
          <p className="mt-1 text-[11px] leading-none text-muted">Mission Operations</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 py-2">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-accent-soft text-accent"
                  : "text-graphite hover:bg-canvas hover:text-ink"
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={2} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-line px-5 py-4">
        <p className="text-[11px] leading-snug text-muted">
          Operations Center Build
          <br />
          v0.1.0 &middot; internal use
        </p>
      </div>
    </aside>
  );
}
