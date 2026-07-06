import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Users } from "lucide-react";
import { MetricCard } from "@/components/metric-card";

describe("MetricCard", () => {
  it("renders label and value", () => {
    render(<MetricCard label="Patients" value="42" />);
    expect(screen.getByText("Patients")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("renders with icon", () => {
    const { container } = render(
      <MetricCard label="Users" value="10" icon={Users} />
    );
    // The icon should render inside a span
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("renders delta with up direction", () => {
    render(
      <MetricCard
        label="Growth"
        value="15%"
        delta="+5%"
        deltaDirection="up"
      />
    );
    expect(screen.getByText("+5%")).toBeInTheDocument();
  });

  it("renders delta with down direction", () => {
    render(
      <MetricCard
        label="Wait"
        value="12m"
        delta="-3m"
        deltaDirection="down"
      />
    );
    expect(screen.getByText("-3m")).toBeInTheDocument();
  });

  it("applies positive delta coloring (green) for up when deltaPositive is true", () => {
    render(
      <MetricCard
        label="Revenue"
        value="$100"
        delta="+10%"
        deltaDirection="up"
        deltaPositive
      />
    );
    const delta = screen.getByText("+10%");
    expect(delta.className).toContain("text-success");
  });

  it("applies negative delta coloring (amber) for up when deltaPositive is false", () => {
    render(
      <MetricCard
        label="Errors"
        value="5"
        delta="+2"
        deltaDirection="up"
        deltaPositive={false}
      />
    );
    const delta = screen.getByText("+2");
    expect(delta.className).toContain("text-warn");
  });

  it("renders hint text", () => {
    render(
      <MetricCard label="Satisfaction" value="4.9" hint="From 50 ratings" />
    );
    expect(screen.getByText("From 50 ratings")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <MetricCard label="Test" value="0" className="extra-class" />
    );
    const card = container.firstChild as HTMLElement;
    expect(card.className).toContain("extra-class");
  });
});
