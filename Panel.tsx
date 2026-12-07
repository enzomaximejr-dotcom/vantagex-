export default function Panel({ title, meta, children, className = "" }: {
  title: string; meta?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <section className={`rounded-md border border-line bg-panel ${className}`}>
      <header className="flex items-baseline justify-between border-b border-line px-3 py-2">
        <h2 className="text-sm font-semibold">{title}</h2>
        {meta && <span className="text-xs text-mute">{meta}</span>}
      </header>
      <div className="p-3 text-sm">{children}</div>
    </section>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="text-mute">{children}</p>;
}
