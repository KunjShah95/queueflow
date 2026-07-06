import type { Metadata } from "next";
import CustomerRecordContent from "./CustomerRecordContent";

export const metadata: Metadata = {
  title: "Customer Record",
  description:
    "Customer records and history. View appointment history, feedback, and engagement patterns across your organization.",
};

export default function CustomerRecordPage() {
  return <CustomerRecordContent />;
}
