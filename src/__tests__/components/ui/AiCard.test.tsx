import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AiCard } from "@/components/ai-card";

describe("AiCard", () => {
  const defaultProps = {
    title: "Schedule Optimization",
    recommendation: "Move patient to afternoon slot",
    rationale: "72% no-show probability for morning slots",
    confidence: 87,
  };

  it("renders title and recommendation", () => {
    render(<AiCard {...defaultProps} />);
    expect(screen.getByText("Schedule Optimization")).toBeInTheDocument();
    expect(
      screen.getByText(/Move patient to afternoon slot/)
    ).toBeInTheDocument();
  });

  it("renders confidence chip with percentage", () => {
    render(<AiCard {...defaultProps} />);
    expect(screen.getByText("87% confidence")).toBeInTheDocument();
  });

  it("shows rationale when 'Why this recommendation' is clicked", () => {
    render(<AiCard {...defaultProps} />);
    const toggleButton = screen.getByText("Why this recommendation");
    fireEvent.click(toggleButton);
    expect(
      screen.getByText("72% no-show probability for morning slots")
    ).toBeInTheDocument();
  });

  it("renders accept button with custom label", () => {
    render(<AiCard {...defaultProps} onAcceptLabel="Apply Now" />);
    expect(screen.getByText("Apply Now")).toBeInTheDocument();
  });

  it("renders accept button with default label", () => {
    render(<AiCard {...defaultProps} />);
    expect(screen.getByText("Apply")).toBeInTheDocument();
  });

  it("renders dismiss button", () => {
    render(<AiCard {...defaultProps} />);
    expect(screen.getByText("Dismiss")).toBeInTheDocument();
  });

  it("shows 'Applied' text after accepting", () => {
    render(<AiCard {...defaultProps} />);
    fireEvent.click(screen.getByText("Apply"));
    expect(screen.getByText("Applied")).toBeInTheDocument();
    expect(screen.queryByText("Dismiss")).not.toBeInTheDocument();
  });

  it("hides the card after dismissing", () => {
    render(<AiCard {...defaultProps} />);
    fireEvent.click(screen.getByText("Dismiss"));
    expect(screen.queryByText("Schedule Optimization")).not.toBeInTheDocument();
  });

  it("renders with different confidence colors", () => {
    const { rerender } = render(
      <AiCard {...defaultProps} confidence={92} />
    );
    expect(screen.getByText("92% confidence")).toBeInTheDocument();

    rerender(<AiCard {...defaultProps} confidence={65} />);
    expect(screen.getByText("65% confidence")).toBeInTheDocument();

    rerender(<AiCard {...defaultProps} confidence={40} />);
    expect(screen.getByText("40% confidence")).toBeInTheDocument();
  });
});
