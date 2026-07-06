import type { Metadata } from "next";
import StaffScheduleContent from "./StaffContent";

export const metadata: Metadata = { title: "Today's Schedule" };

export default function StaffSchedulePage() {
  return <StaffScheduleContent />;
}
