import type { Metadata } from "next";
import BranchMapContent from "./BranchMapContent";

export const metadata: Metadata = {
  title: "Branch Operations",
  description:
    "Interactive multi-branch map with real-time queue load, staff allocation, and performance metrics for every location.",
};

export default function BranchMapPage() {
  return <BranchMapContent />;
}
