import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import InsightsContent from "@/app/admin/insights/InsightsContent";

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe("InsightsContent", () => {
  it("renders the heading", () => {
    render(<InsightsContent />);
    expect(screen.getByText("AI Insight Center")).toBeInTheDocument();
  });

  it("renders predictive actions section", () => {
    render(<InsightsContent />);
    expect(screen.getByText("Predictive Actions")).toBeInTheDocument();
    expect(screen.getByText("High Confidence")).toBeInTheDocument();
    expect(screen.getByText("Medium Confidence")).toBeInTheDocument();
  });

  it("renders predictive action texts", () => {
    render(<InsightsContent />);
    expect(
      screen.getByText(/35% surge in walk-ins expected/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Historical lull detected/)
    ).toBeInTheDocument();
  });

  it("renders Deploy Staff and Review Schedule buttons", () => {
    render(<InsightsContent />);
    expect(screen.getByText("Deploy Staff")).toBeInTheDocument();
    expect(screen.getByText("Review Schedule")).toBeInTheDocument();
  });

  it("renders the chart section", () => {
    render(<InsightsContent />);
    expect(screen.getByText("No-Show Probability")).toBeInTheDocument();
  });

  it("renders demand leveling section", () => {
    render(<InsightsContent />);
    expect(screen.getByText("Demand Leveling")).toBeInTheDocument();
  });

  it("renders load percentages", () => {
    render(<InsightsContent />);
    expect(screen.getByText("120%")).toBeInTheDocument();
    expect(screen.getByText("85%")).toBeInTheDocument();
  });

  it("renders the imbalance warning", () => {
    render(<InsightsContent />);
    expect(screen.getByText("Imbalance")).toBeInTheDocument();
    expect(
      screen.getByText("Redirect walk-ins to balance wait times.")
    ).toBeInTheDocument();
  });
});
