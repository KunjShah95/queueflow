import type { Metadata } from "next";
import CustomerRecordContent from "./CustomerRecordContent";

export const metadata: Metadata = { title: "Customer Record" };

export default function CustomerRecordPage() {
  return <CustomerRecordContent />;
}
