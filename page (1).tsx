import { notFound } from "next/navigation";
import Workspace from "@/components/Workspace";
import Panel, { Empty } from "@/components/Panel";
import { CATEGORIES, FUTURE_SECTIONS } from "@/lib/markets";

export function generateStaticParams() {
  return [...CATEGORIES.map((c) => ({ section: c.id })), ...FUTURE_SECTIONS.map((s) => ({ section: s.slug }))];
}

export default async function Section({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const cat = CATEGORIES.find((c) => c.id === section);
  if (cat) return <Workspace title={cat.name} blurb={cat.blurb} instruments={cat.instruments} />;

  const future = FUTURE_SECTIONS.find((s) => s.slug === section);
  if (!future) notFound();
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-xl font-semibold">{future.name}</h1>
      <Panel title={`Planned for Phase ${future.phase}`}><Empty>{future.summary}</Empty></Panel>
    </div>
  );
}
