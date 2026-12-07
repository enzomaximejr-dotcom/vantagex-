"use client";
import { useState } from "react";
import type { Instrument } from "@/lib/markets";
import Panel, { Empty } from "./Panel";
import SignalBadge, { SIGNALS } from "./SignalBadge";
import TradingViewChart from "./TradingViewChart";

const MTF = ["Monthly", "Weekly", "Daily", "4H", "1H", "30M", "15M", "5M", "1M"];

export default function Workspace({ title, blurb, instruments }: { title: string; blurb: string; instruments: Instrument[] }) {
  const [sel, setSel] = useState(instruments[0]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold">{title}</h1>
          <p className="text-sm text-mute">{blurb}</p>
        </div>
        <span className="flex items-center gap-2 text-xs text-mute">
          <span className="h-2 w-2 rounded-full bg-mute" /> No market data provider connected
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Instruments">
        {instruments.map((i) => (
          <button key={i.tv} role="tab" aria-selected={i.tv === sel.tv} onClick={() => setSel(i)}
            className={`rounded border px-2.5 py-1 text-sm ${i.tv === sel.tv ? "border-ink/40 bg-raised font-medium" : "border-line text-mute hover:bg-raised hover:text-ink"}`}>
            {i.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 xl:grid-cols-[1fr_20rem]">
        <div className="flex min-w-0 flex-col gap-3">
          <TradingViewChart symbol={sel.tv} />
          <Panel title="Multi-timeframe alignment" meta={sel.label}>
            <Empty>Needs historical candles from a data provider. Direction is shown per timeframe only when enough data exists, never invented.</Empty>
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
              {MTF.map((t) => (
                <li key={t} className="rounded border border-line px-2 py-1.5 text-center">
                  <div className="text-xs text-mute">{t}</div>
                  <div className="num text-sm text-mute">No data</div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="flex flex-col gap-3">
          <Panel title="Signal" meta={sel.label}>
            <Empty>The signal engine arrives in Phase 3. A signal will show its score breakdown, supporting and conflicting evidence, data source and timestamp.</Empty>
            <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Signal scale">
              {SIGNALS.map((s) => <SignalBadge key={s} signal={s} />)}
            </div>
          </Panel>
          <Panel title="Key levels"><Empty>Support and resistance are calculated from candles in Phase 3.</Empty></Panel>
          <Panel title="Sentiment"><Empty>Needs a sentiment source such as CFTC reports. Added in Phase 4.</Empty></Panel>
          <Panel title="AI analysis"><Empty>Available in Phase 4, once it can answer from retrieved data.</Empty></Panel>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <Panel title="Economic calendar" meta="Africa/Kigali"><Empty>No calendar provider connected. High-impact events and countdowns appear here in Phase 4.</Empty></Panel>
        <Panel title="Latest news"><Empty>No news provider connected. Headlines link to their original publishers in Phase 4.</Empty></Panel>
        <Panel title="Recent alerts"><Empty>You have no alerts yet. Alerts arrive in Phase 5 with accounts.</Empty></Panel>
      </div>

      <div className="rounded-md border border-line bg-panel px-3 py-2 text-sm text-mute" aria-label="Market ticker">
        Market ticker: waiting for a live price feed. Prices will show source and last-updated time.
      </div>
    </div>
  );
}
