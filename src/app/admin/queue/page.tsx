import type { Metadata } from "next";
import QueueStatusContent from "./QueueStatusContent";

export const metadata: Metadata = { title: "Live Queue Status" };

export default function LiveQueueStatusPage() {
  return <QueueStatusContent />;
}
