import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SettingsContent from "@/app/admin/settings/SettingsContent";

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe("SettingsContent", () => {
  it("renders the heading", () => {
    render(<SettingsContent />);
    expect(screen.getByText("Configuration Editor")).toBeInTheDocument();
  });

  it("renders tab buttons", () => {
    render(<SettingsContent />);
    expect(screen.getByText("Services")).toBeInTheDocument();
    expect(screen.getByText("Team")).toBeInTheDocument();
    expect(screen.getByText("Working Hours")).toBeInTheDocument();
  });

  it("Services tab is active by default", () => {
    render(<SettingsContent />);
    const servicesTab = screen.getByText("Services");
    expect(servicesTab.className).toContain("border-brand-800");
  });

  it("switches active tab on click", () => {
    render(<SettingsContent />);
    const teamTab = screen.getByText("Team");
    fireEvent.click(teamTab);
    expect(teamTab.className).toContain("border-brand-800");
  });

  it("renders services table", () => {
    render(<SettingsContent />);
    expect(screen.getByText("Active Services")).toBeInTheDocument();
    expect(screen.getByText("General Consultation")).toBeInTheDocument();
    expect(screen.getByText("Specialist Review")).toBeInTheDocument();
    expect(screen.getByText("Follow-up")).toBeInTheDocument();
  });

  it("renders table headers", () => {
    render(<SettingsContent />);
    // "Service Name" appears both as table header and as label in the Edit panel
    const nameHeaders = screen.getAllByText("Service Name");
    expect(nameHeaders.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Duration")).toBeInTheDocument();
    expect(screen.getByText("Price")).toBeInTheDocument();
    expect(screen.getByText("Actions")).toBeInTheDocument();
  });

  it("renders service durations and prices", () => {
    render(<SettingsContent />);
    expect(screen.getByText("30 min")).toBeInTheDocument();
    expect(screen.getByText("$150.00")).toBeInTheDocument();
    const sixtyMinTexts = screen.getAllByText("60 min");
    expect(sixtyMinTexts.length).toBeGreaterThanOrEqual(1);
    // "$300.00" may be duplicated
    const priceTexts = screen.getAllByText("$300.00");
    expect(priceTexts.length).toBeGreaterThanOrEqual(1);
  });

  it("renders Add Service button", () => {
    render(<SettingsContent />);
    expect(screen.getByText("Add Service")).toBeInTheDocument();
  });

  it("renders the edit panel", () => {
    render(<SettingsContent />);
    expect(screen.getByText("Edit Service")).toBeInTheDocument();
    expect(screen.getByText("Save Changes")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });
});
