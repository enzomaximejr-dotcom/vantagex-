import Workspace from "@/components/Workspace";
import { CATEGORIES } from "@/lib/markets";

export default function Overview() {
  const all = CATEGORIES.flatMap((c) => c.instruments);
  return <Workspace title="Overview" blurb="One chart across every market. Pick an instrument to begin." instruments={all} />;
}
