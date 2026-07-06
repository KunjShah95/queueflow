import type { Metadata } from "next";
import ResourceManagerContent from "./ResourceManagerContent";

export const metadata: Metadata = {
  title: "Resource Manager",
  description:
    "Manage staff schedules, resource allocation, and capacity planning across all branches and services.",
};

export default function ResourceManagerPage() {
  return <ResourceManagerContent />;
}
