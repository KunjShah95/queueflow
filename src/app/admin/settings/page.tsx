import type { Metadata } from "next";
import SettingsContent from "./SettingsContent";

export const metadata: Metadata = {
  title: "Organization Settings",
  description:
    "Configure organization settings for branches, services, staff roles, and third-party integrations.",
};

export default function SettingsPage() {
  return <SettingsContent />;
}
