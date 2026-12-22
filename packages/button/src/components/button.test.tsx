import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { runAxe } from "../../../../src/test/utils/axe";
import { Button } from "./button";

describe("Button", () => {
  it("renders with default variant and size", () => {
    render(<Button>Click me</Button>);

    const button = screen.getByRole("button", { name: "Click me" });

    expect(button).toBeInTheDocument();
    expect(button).toHaveClass(
      "dc-button",
      "dc-button--primary",
      "dc-button--md",
    );
    expect(button).toHaveAttribute("type", "button");
  });

  it("renders the selected variant", () => {
    render(<Button variant="secondary">Secondary</Button>);

    expect(screen.getByRole("button")).toHaveClass("dc-button--secondary");
  });

  it("renders the selected size", () => {
    render(<Button size="lg">Large</Button>);

    expect(screen.getByRole("button")).toHaveClass("dc-button--lg");
  });

  it("forwards native button props", () => {
    render(
      <Button
        type="submit"
        disabled
        name="save"
        aria-label="Save changes"
        className="custom-class"
      >
        Save
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Save changes" });

    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveAttribute("name", "save");
    expect(button).toBeDisabled();
    expect(button).toHaveClass("custom-class");
    expect(button).toHaveClass("dc-button");
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Click me</Button>);

    await user.click(screen.getByRole("button", { name: "Click me" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("forwards its ref to the native button element", () => {
    const ref = createRef<HTMLButtonElement>();

    render(<Button ref={ref}>Click me</Button>);

    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it.each(["primary", "secondary", "outline"] as const)(
    "renders the %s variant",
    (variant) => {
      render(<Button variant={variant}>Click me</Button>);

      expect(screen.getByRole("button")).toHaveClass(`dc-button--${variant}`);
    },
  );

  it.each(["sm", "md", "lg"] as const)("renders the %s size", (size) => {
    render(<Button size={size}>Click me</Button>);

    expect(screen.getByRole("button")).toHaveClass(`dc-button--${size}`);
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Click me
      </Button>,
    );

    await user.click(screen.getByRole("button"));

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("should have no detectable accessibility violations", async () => {
    const { container } = render(<Button>Save changes</Button>);

    const results = await runAxe(container);

    expect(results.violations).toHaveLength(0);
  });

  it("detects buttons without accessible names", async () => {
    // oxlint-disable-next-line jsx-a11y/control-has-associated-label
    const { container } = render(<button />);

    const results = await runAxe(container);

    expect(
      results.violations.some((violation) => violation.id === "button-name"),
    ).toBe(true);
  });
});
