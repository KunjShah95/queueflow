import { describe, it, expect, vi, beforeAll } from "vitest";
import { render, screen, act } from "@testing-library/react";
import ActiveConsultationPage from "@/app/staff/consultation/page";

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

vi.mock("@/lib/api/client", () => ({
  api: {
    get: () => Promise.reject(new Error("No API")),
    post: () => Promise.reject(new Error("No API")),
    patch: () => Promise.reject(new Error("No API")),
    auth: { me: () => Promise.reject(new Error("No API")) },
    appointments: { list: () => Promise.reject(new Error("No API")) },
  },
}));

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
    expect(screen.getByText(/Serving/)).toBeInTheDocument();
  });

  it("renders patient details", () => {
    render(<ActiveConsultationPage />);
    const serviceTexts = screen.getAllByText("General Consultation");
    expect(serviceTexts.length).toBeGreaterThanOrEqual(1);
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
});
