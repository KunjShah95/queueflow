import type { Metadata } from "next";
import WalkInDesktopContent from "./WalkInDesktopContent";

export const metadata: Metadata = {
  title: "Walk-in Hub",
  description:
    "Register and manage walk-in customers. Create queue entries and track service flow in real time.",
};

export default function WalkInDesktopHub() {
  return <WalkInDesktopContent />;
}
