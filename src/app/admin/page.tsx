import type { Metadata } from "next";
import ExecutiveDashboardContent from "./ExecutiveDashboardContent";

export const metadata: Metadata = {
  title: "Executive Dashboard",
  description:
    "Real-time queue intelligence, AI-powered insights, and branch performance metrics across your entire organization.",
};

export default function ExecutiveDashboardPage() {
  return <ExecutiveDashboardContent />;
}
