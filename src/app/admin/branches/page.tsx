import type { Metadata } from "next";
import BranchMapContent from "./BranchMapContent";

export const metadata: Metadata = { title: "Branch Operations" };

export default function BranchMapPage() {
  return <BranchMapContent />;
}
