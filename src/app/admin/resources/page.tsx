import type { Metadata } from "next";
import ResourceManagerContent from "./ResourceManagerContent";

export const metadata: Metadata = { title: "Resource Manager" };

export default function ResourceManagerPage() {
  return <ResourceManagerContent />;
}
