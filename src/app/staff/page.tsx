import type { Metadata } from "next";
import StaffScheduleContent from "./StaffContent";

export const metadata: Metadata = {
  title: "Today's Schedule",
  description:
    "View your daily schedule, upcoming appointments, and queue status at a glance.",
};

export default function StaffSchedulePage() {
  return <StaffScheduleContent />;
}
