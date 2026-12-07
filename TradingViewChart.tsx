"use client";
import { useEffect, useRef, useState } from "react";
import { tvUrl } from "@/lib/markets";

// Embeds TradingView's free Advanced Chart widget. Its data stays inside the widget:
// VANTAGE cannot read it, so it is never used for VANTAGE signals.
export default function TradingViewChart({ symbol }: { symbol: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const read = () => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    host.innerHTML = '<div class="tradingview-widget-container__widget" style="height:100%;width:100%"></div>';
    const s = document.createElement("script");
    s.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    s.async = true;
    s.innerHTML = JSON.stringify({
      autosize: true, symbol, interval: "60", timezone: "Africa/Kigali", theme, style: "1",
      locale: "en", allow_symbol_change: false, hide_side_toolbar: false, withdateranges: true,
      support_host: "https://www.tradingview.com",
    });
    host.appendChild(s);
    return () => { host.innerHTML = ""; };
  }, [symbol, theme]);

  return (
    <div className="flex flex-col gap-2">
      <div ref={ref} className="tradingview-widget-container h-[28rem] w-full overflow-hidden rounded border border-line lg:h-[32rem]" />
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-mute">
        <span>Chart data is supplied by TradingView and may be delayed. It is not used in VANTAGE analysis.</span>
        <a href={tvUrl(symbol)} target="_blank" rel="noopener noreferrer"
          className="rounded border border-line px-3 py-1.5 text-sm font-semibold text-ink hover:bg-raised">
          OPEN IN TRADINGVIEW
        </a>
      </div>
    </div>
  );
}
