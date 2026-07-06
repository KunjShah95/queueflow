import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import StaffScheduleContent from "@/app/staff/StaffContent";

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe("StaffScheduleContent", () => {
  it("renders the heading", () => {
    render(<StaffScheduleContent />);
    expect(screen.getByText("Today's Schedule")).toBeInTheDocument();
  });

  it("renders metric cards", () => {
    render(<StaffScheduleContent />);
    expect(screen.getByText("Appointments today")).toBeInTheDocument();
    expect(screen.getByText("Currently waiting")).toBeInTheDocument();
    expect(screen.getByText("Avg consultation")).toBeInTheDocument();
    expect(screen.getByText("No-show risk today")).toBeInTheDocument();
  });

  it("renders metric values", () => {
    render(<StaffScheduleContent />);
    expect(screen.getByText("14")).toBeInTheDocument();
    expect(screen.getByText("6")).toBeInTheDocument();
    // "18m" appears once in MetricCard value, but also in table row wait times
    const durationTexts = screen.getAllByText("18m");
    expect(durationTexts.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("renders AI recommendation card", () => {
    render(<StaffScheduleContent />);
    expect(screen.getByText("Schedule optimization")).toBeInTheDocument();
  });

  it("renders the appointment list section", () => {
    render(<StaffScheduleContent />);
    expect(screen.getByText("Appointments")).toBeInTheDocument();
  });

  it("renders schedule entries", () => {
    render(<StaffScheduleContent />);
    expect(screen.getByText("Amelia Ford")).toBeInTheDocument();
    expect(screen.getByText("Noah Patel")).toBeInTheDocument();
    expect(screen.getByText("Lucia Mendez")).toBeInTheDocument();
    expect(screen.getByText("Jordan Rivera")).toBeInTheDocument();
  });

  it("renders status badges", () => {
    render(<StaffScheduleContent />);
    // "Completed" appears on multiple appointments (Amelia Ford, Noah Patel)
    const completedBadges = screen.getAllByText("Completed");
    expect(completedBadges.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("In progress")).toBeInTheDocument();
  });

  it("renders the queue monitor link", () => {
    render(<StaffScheduleContent />);
    expect(screen.getByText("Open queue monitor →")).toBeInTheDocument();
  });

  it("renders Apply and Dismiss buttons on AI card", () => {
    render(<StaffScheduleContent />);
    expect(screen.getByText("Apply changes")).toBeInTheDocument();
    expect(screen.getByText("Dismiss")).toBeInTheDocument();
  });
});
