export type Signal = "EXTREME SELL" | "SELL" | "WAIT" | "BUY" | "EXTREME BUY";

const STYLE: Record<Signal, string> = {
  "EXTREME SELL": "bg-xsell/20 text-xsell border-xsell/60",
  SELL: "bg-sell/15 text-sell border-sell/50",
  WAIT: "bg-wait/15 text-wait border-wait/50",
  BUY: "bg-buy/15 text-buy border-buy/50",
  "EXTREME BUY": "bg-xbuy/20 text-xbuy border-xbuy/60",
};

export const SIGNALS = Object.keys(STYLE) as Signal[];

export default function SignalBadge({ signal }: { signal: Signal }) {
  return <span className={`inline-block rounded border px-2 py-0.5 text-xs font-semibold ${STYLE[signal]}`}>{signal}</span>;
}
