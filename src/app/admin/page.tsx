import type { Metadata } from "next";
import ExecutiveDashboardContent from "./ExecutiveDashboardContent";

export const metadata: Metadata = { title: "Executive Dashboard" };

export default function ExecutiveDashboardPage() {
  return <ExecutiveDashboardContent />;
}
