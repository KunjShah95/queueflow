import type { Metadata } from "next";
import SettingsContent from "./SettingsContent";

export const metadata: Metadata = { title: "Organization Settings" };

export default function SettingsPage() {
  return <SettingsContent />;
}
