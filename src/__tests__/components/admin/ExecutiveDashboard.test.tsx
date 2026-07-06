import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ExecutiveDashboardContent from "@/app/admin/ExecutiveDashboardContent";

// Mock framer-motion to avoid issues in tests
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe("ExecutiveDashboardContent", () => {
  it("renders the heading", () => {
    render(<ExecutiveDashboardContent />);
    expect(screen.getByText("Executive Overview")).toBeInTheDocument();
  });

  it("renders KPI metric cards", () => {
    render(<ExecutiveDashboardContent />);
    expect(screen.getByText("Revenue Today")).toBeInTheDocument();
    expect(screen.getByText("Avg Wait Time")).toBeInTheDocument();
    expect(screen.getByText("Total Bookings")).toBeInTheDocument();
    expect(screen.getByText("Staff Efficiency")).toBeInTheDocument();
  });

  it("renders KPI values", () => {
    render(<ExecutiveDashboardContent />);
    expect(screen.getByText("$14,250")).toBeInTheDocument();
    // "18m" appears as MetricCard value, and also in queue table row wait times
    const waitTexts = screen.getAllByText("18m");
    expect(waitTexts.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("342")).toBeInTheDocument();
    expect(screen.getByText("94/100")).toBeInTheDocument();
  });

  it("renders queue table headers", () => {
    render(<ExecutiveDashboardContent />);
    expect(screen.getByText("ID")).toBeInTheDocument();
    expect(screen.getByText("Client")).toBeInTheDocument();
    expect(screen.getByText("Service")).toBeInTheDocument();
    expect(screen.getByText("Branch")).toBeInTheDocument();
    expect(screen.getByText("Wait")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
  });

  it("renders queue data rows", () => {
    render(<ExecutiveDashboardContent />);
    expect(screen.getByText("Sarah Jenkins")).toBeInTheDocument();
    expect(screen.getByText("Michael Chen")).toBeInTheDocument();
    expect(screen.getByText("Emily Davis")).toBeInTheDocument();
  });

  it("renders the AI Insights panel", () => {
    render(<ExecutiveDashboardContent />);
    expect(screen.getByText("AI Insights")).toBeInTheDocument();
    expect(screen.getByText("Staffing Alert")).toBeInTheDocument();
    expect(screen.getByText("Revenue Forecast")).toBeInTheDocument();
    expect(screen.getByText("Queue Optimization")).toBeInTheDocument();
  });

  it("renders chart section titles", () => {
    render(<ExecutiveDashboardContent />);
    const demandTitles = screen.getAllByText("Demand Forecast");
    expect(demandTitles.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("No-Show Analytics")).toBeInTheDocument();
  });

  it("renders the Add Walk-in button", () => {
    render(<ExecutiveDashboardContent />);
    expect(screen.getByText("Add Walk-in")).toBeInTheDocument();
  });
});
