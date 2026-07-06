import type { Metadata } from "next";
import PaymentsContent from "./PaymentsContent";

export const metadata: Metadata = {
  title: "Payments & Invoicing",
  description:
    "Payments and invoicing hub. Manage subscriptions, billing, and transaction history for your organization.",
};

export default function PaymentsPage() {
  return <PaymentsContent />;
}
