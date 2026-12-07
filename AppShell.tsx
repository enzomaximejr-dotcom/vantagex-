"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES, FUTURE_SECTIONS } from "@/lib/markets";

const NAV = [
  { href: "/", name: "Overview" },
  ...CATEGORIES.map((c) => ({ href: `/${c.id}`, name: c.name })),
  ...["scanner", "opportunities", "analyst", "calendar", "strategies", "backtesting", "risk", "journal", "watchlists", "settings"].map((s) => ({
    href: `/${s}`, name: FUTURE_SECTIONS.find((f) => f.slug === s)!.name,
  })),
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("vantage-theme");
      if (saved === "light" || saved === "dark") setTheme(saved);
    } catch { /* storage unavailable: keep dark default */ }
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("vantage-theme", theme); } catch { /* ignore */ }
  }, [theme]);
  useEffect(() => setOpen(false), [path]);

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[13rem_1fr]">
      <aside className={`${open ? "block" : "hidden"} border-r border-line bg-panel lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto`}>
        <div className="hidden px-4 py-4 text-lg font-semibold tracking-wide lg:block">VANTAGE</div>
        <nav aria-label="Primary" className="flex flex-col gap-0.5 px-2 pb-4 pt-2 lg:pt-0">
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
                className={`rounded px-3 py-1.5 text-sm transition-colors ${active ? "bg-raised font-medium text-ink" : "text-mute hover:bg-raised hover:text-ink"}`}>
                {n.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-line bg-panel px-4 py-2">
          <div className="flex items-center gap-3">
            <button className="rounded border border-line px-2 py-1 text-sm lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>Menu</button>
            <span className="font-semibold tracking-wide lg:hidden">VANTAGE</span>
            <span className="text-xs text-mute">Timezone: Africa/Kigali</span>
          </div>
          <button className="rounded border border-line px-2 py-1 text-sm hover:bg-raised"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </header>
        <main className="min-w-0 flex-1 p-3 lg:p-4">{children}</main>
        <footer className="border-t border-line bg-panel px-4 py-2 text-xs text-mute">
          Educational analysis only, not personalised financial advice. Technical signals are not predictions. Charts by TradingView.
        </footer>
      </div>
    </div>
  );
}
