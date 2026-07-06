import type { Metadata } from "next";
import QueueStatusContent from "./QueueStatusContent";

export const metadata: Metadata = {
  title: "Live Queue Status",
  description:
    "Monitor real-time queue activity across all branches. Track wait times, ticket flow, and service status instantly.",
};

export default function LiveQueueStatusPage() {
  return <QueueStatusContent />;
}
