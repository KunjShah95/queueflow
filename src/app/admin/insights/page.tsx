import type { Metadata } from "next";
import InsightsContent from "./InsightsContent";

export const metadata: Metadata = { title: "AI Insight Center" };

export default function InsightsPage() {
  return <InsightsContent />;
}
