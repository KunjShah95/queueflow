import type { Metadata } from "next";
import StaffAnalyticsContent from "./StaffAnalyticsContent";

export const metadata: Metadata = { title: "Staff Analytics" };

export default function StaffAnalyticsPage() {
  return <StaffAnalyticsContent />;
}
