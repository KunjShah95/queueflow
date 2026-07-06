import type { Metadata } from "next";
import StaffAnalyticsContent from "./StaffAnalyticsContent";

export const metadata: Metadata = {
  title: "Staff Analytics",
  description:
    "Staff performance analytics with key metrics on service speed, customer volume, and satisfaction ratings.",
};

export default function StaffAnalyticsPage() {
  return <StaffAnalyticsContent />;
}
