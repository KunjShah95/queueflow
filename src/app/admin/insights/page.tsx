import type { Metadata } from "next";
import InsightsContent from "./InsightsContent";

export const metadata: Metadata = {
  title: "AI Insight Center",
  description:
    "AI-powered predictive analytics for queue management. Forecast demand, detect no-show patterns, and optimize staffing.",
};

export default function InsightsPage() {
  return <InsightsContent />;
}
