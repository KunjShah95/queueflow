import type { Metadata } from "next";
import PaymentsContent from "./PaymentsContent";

export const metadata: Metadata = { title: "Payments & Invoicing" };

export default function PaymentsPage() {
  return <PaymentsContent />;
}
