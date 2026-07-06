import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import QueueStatusContent from "@/app/admin/queue/QueueStatusContent";

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe("QueueStatusContent", () => {
  it("renders the heading", () => {
    render(<QueueStatusContent />);
    expect(screen.getByText("Live Queue Status")).toBeInTheDocument();
  });

  it("renders metric cards", () => {
    render(<QueueStatusContent />);
    expect(screen.getByText("Total in Queue")).toBeInTheDocument();
    expect(screen.getByText("Avg Wait")).toBeInTheDocument();
    expect(screen.getByText("Active Branches")).toBeInTheDocument();
    expect(screen.getByText("Served Today")).toBeInTheDocument();
  });

  it("renders metric values", () => {
    render(<QueueStatusContent />);
    // "41" is the total queue count, "18m" is avg wait
    const totalTexts = screen.getAllByText("41");
    expect(totalTexts.length).toBeGreaterThanOrEqual(1);
    const avgWaitTexts = screen.getAllByText("18m");
    expect(avgWaitTexts.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("127")).toBeInTheDocument();
  });

  it("renders branch overview cards", () => {
    render(<QueueStatusContent />);
    const downtownCards = screen.getAllByText("Downtown Flagship");
    expect(downtownCards.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Northside")).toBeInTheDocument();
    expect(screen.getByText("Westside Hub")).toBeInTheDocument();
    expect(screen.getByText("South Loop")).toBeInTheDocument();
  });

  it("renders the Now Serving section", () => {
    render(<QueueStatusContent />);
    expect(screen.getByText("Now Serving")).toBeInTheDocument();
    expect(screen.getByText("Sarah Jenkins")).toBeInTheDocument();
  });

  it("renders the waiting queue", () => {
    render(<QueueStatusContent />);
    expect(screen.getByText("Michael Chen")).toBeInTheDocument();
    expect(screen.getByText("Emily Davis")).toBeInTheDocument();
    expect(screen.getByText("Robert Kim")).toBeInTheDocument();
  });

  it("renders the Call Next button", () => {
    render(<QueueStatusContent />);
    expect(screen.getByText("Call Next")).toBeInTheDocument();
  });

  it("renders branch status badges", () => {
    render(<QueueStatusContent />);
    expect(screen.getByText("Efficient")).toBeInTheDocument();
    expect(screen.getByText("Overloaded")).toBeInTheDocument();
    const delayedTexts = screen.getAllByText("Delayed");
    expect(delayedTexts.length).toBeGreaterThanOrEqual(1);
  });
});
