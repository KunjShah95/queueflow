import type { Metadata } from "next";
import WalkInDesktopContent from "./WalkInDesktopContent";

export const metadata: Metadata = { title: "Walk-in Hub" };

export default function WalkInDesktopHub() {
  return <WalkInDesktopContent />;
}
