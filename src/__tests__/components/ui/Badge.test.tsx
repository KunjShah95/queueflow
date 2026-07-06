import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge, LiveDot } from "@/components/ui/badge";

describe("Badge", () => {
  it("renders with default (brand) variant", () => {
    render(<Badge>Active</Badge>);
    const badge = screen.getByText("Active");
    expect(badge).toBeInTheDocument();
    expect(badge.className).toContain("rounded-full");
  });

  it("renders with live variant", () => {
    render(<Badge variant="live">Live</Badge>);
    const badge = screen.getByText("Live");
    expect(badge).toBeInTheDocument();
  });

  it("renders with danger variant", () => {
    render(<Badge variant="danger">Critical</Badge>);
    const badge = screen.getByText("Critical");
    expect(badge).toBeInTheDocument();
  });

  it("renders with warn variant", () => {
    render(<Badge variant="warn">Warning</Badge>);
    const badge = screen.getByText("Warning");
    expect(badge).toBeInTheDocument();
  });

  it("renders with neutral variant", () => {
    render(<Badge variant="neutral">Info</Badge>);
    const badge = screen.getByText("Info");
    expect(badge).toBeInTheDocument();
  });

  it("renders with solid variant", () => {
    render(<Badge variant="solid">Solid</Badge>);
    const badge = screen.getByText("Solid");
    expect(badge).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<Badge className="custom-class">Custom</Badge>);
    const badge = screen.getByText("Custom");
    expect(badge.className).toContain("custom-class");
  });
});

describe("LiveDot", () => {
  it("renders a pulsing indicator", () => {
    render(<LiveDot />);
    const dot = document.querySelector(".animate-ping");
    expect(dot).toBeInTheDocument();
  });

  it("applies custom className to the container", () => {
    const { container } = render(<LiveDot className="my-dot" />);
    const outer = container.firstChild as HTMLElement;
    expect(outer.className).toContain("my-dot");
  });
});
