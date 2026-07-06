import { describe, it, expect, vi, beforeAll } from "vitest";
import { render, screen, act } from "@testing-library/react";
import ActiveConsultationPage from "@/app/staff/consultation/page";

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock setInterval
beforeAll(() => {
  vi.useFakeTimers();
});

describe("ActiveConsultationPage", () => {
  it("renders the heading", () => {
    render(<ActiveConsultationPage />);
    expect(screen.getByText("Active Consultation")).toBeInTheDocument();
  });

  it("renders patient info", () => {
    render(<ActiveConsultationPage />);
    expect(screen.getByText("Lucia Mendez")).toBeInTheDocument();
    expect(screen.getByText(/Age 34 · Patient #48213/)).toBeInTheDocument();
  });

  it("renders patient details", () => {
    render(<ActiveConsultationPage />);
    expect(screen.getByText("General Consultation")).toBeInTheDocument();
    expect(screen.getByText("Penicillin")).toBeInTheDocument();
  });

  it("renders session timer", () => {
    render(<ActiveConsultationPage />);
    expect(screen.getByText("Session time")).toBeInTheDocument();
  });

  it("renders consultation notes textarea", () => {
    render(<ActiveConsultationPage />);
    const textarea = screen.getByRole("textbox", { name: /Consultation notes/i });
    expect(textarea).toBeInTheDocument();
    expect(textarea).toHaveValue(
      "BP 128/82 — improved from March (142/95). Patient reports better sleep since medication change."
    );
  });

  it("renders action buttons", () => {
    render(<ActiveConsultationPage />);
    expect(screen.getByText("Complete consultation")).toBeInTheDocument();
    expect(screen.getByText("Schedule follow-up")).toBeInTheDocument();
  });

  it("renders the allergy warning", () => {
    render(<ActiveConsultationPage />);
    expect(
      screen.getByText(/review blood pressure medication/)
    ).toBeInTheDocument();
  });
});
