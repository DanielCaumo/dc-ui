import "@testing-library/jest-dom/vitest";

import {
  createElement,
  createRef,
  type ComponentProps,
  type ComponentType,
  type Ref,
} from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { Input } from "./input";

describe("Input", () => {
  describe("Rendering", () => {
    it("renders an input element", () => {
      render(<Input />);

      expect(screen.getByRole("textbox")).toBeTruthy();
    });

    it("renders the label and associates it with the input", () => {
      render(<Input label="Full name" />);

      const input = screen.getByRole("textbox", {
        name: "Full name",
      });

      expect(input).toBeTruthy();
      expect(input.getAttribute("id")).not.toBeNull();
    });

    it("generates an id when one is not provided", () => {
      render(<Input label="Email" />);

      expect(
        screen.getByRole("textbox", {
          name: "Email",
        }),
      ).toHaveAttribute("id");
    });

    it("uses the provided id", () => {
      render(<Input id="user-email" label="Email" />);

      expect(screen.getByRole("textbox")).toHaveAttribute("id", "user-email");
    });

    it("renders the required indicator", () => {
      render(<Input label="Email" required />);

      expect(screen.getByText("*")).toBeTruthy();
      expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("Description and error", () => {
    it("renders the description and associates it with the input", () => {
      render(
        <Input label="Email" description="We will never share your email." />,
      );

      const input = screen.getByRole("textbox");
      const description = screen.getByText("We will never share your email.");

      expect(description).toHaveAttribute("id");
      expect(input).toHaveAttribute("aria-describedby", description.id);
    });

    it("renders the error and marks the input as invalid", () => {
      render(<Input label="Email" error="Enter a valid email address." />);

      const input = screen.getByRole("textbox");
      const error = screen.getByText("Enter a valid email address.");

      expect(input).toHaveAttribute("aria-invalid", "true");
      expect(input).toHaveAttribute("aria-errormessage", error.id);
      expect(input).toHaveAttribute("aria-describedby", error.id);
    });

    it("associates both description and error with the input", () => {
      render(
        <Input
          label="Email"
          description="Enter your email."
          error="Invalid email."
        />,
      );

      const input = screen.getByRole("textbox");
      const description = screen.getByText("Enter your email.");
      const error = screen.getByText("Invalid email.");

      expect(input).toHaveAttribute(
        "aria-describedby",
        `${description.id} ${error.id}`,
      );
    });

    it("preserves an externally provided aria-describedby", () => {
      render(
        <>
          <span id="external-description">Additional information</span>
          <Input
            label="Email"
            description="Enter your email."
            aria-describedby="external-description"
          />
        </>,
      );

      const input = screen.getByRole("textbox");
      const description = screen.getByText("Enter your email.");

      expect(input).toHaveAttribute(
        "aria-describedby",
        `external-description ${description.id}`,
      );
    });

    it("announces the error message politely", () => {
      render(<Input label="Email" error="Invalid email." />);

      expect(screen.getByText("Invalid email.")).toHaveAttribute(
        "aria-live",
        "polite",
      );
    });

    it("does not mark the input invalid when there is no error", () => {
      render(<Input label="Email" />);

      expect(screen.getByRole("textbox")).not.toHaveAttribute(
        "aria-invalid",
        "true",
      );
    });
  });

  describe("Variants and sizes", () => {
    it.each(["sm", "md", "lg"] as const)("renders the %s size", (size) => {
      const { container } = render(<Input size={size} />);

      expect(container.firstChild).toHaveClass(`dc-input--${size}`);
    });

    it.each(["outline", "filled"] as const)(
      "renders the %s variant",
      (variant) => {
        const { container } = render(<Input variant={variant} />);

        expect(container.firstChild).toHaveClass(`dc-input--${variant}`);
      },
    );

    it("uses the default size and variant", () => {
      const { container } = render(<Input />);

      expect(container.firstChild).toHaveClass("dc-input--md");
      expect(container.firstChild).toHaveClass("dc-input--outline");
    });

    it("merges the custom root class", () => {
      const { container } = render(<Input className="custom-input" />);

      expect(container.firstChild).toHaveClass("custom-input");
    });

    it("applies the custom input class to the native element", () => {
      render(<Input inputClassName="custom-field" />);

      expect(screen.getByRole("textbox")).toHaveClass("custom-field");
    });
  });

  describe("Native attributes and states", () => {
    it("forwards native input attributes", () => {
      render(
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="name@example.com"
          required
        />,
      );

      const input = screen.getByRole("textbox");

      expect(input).toHaveAttribute("type", "email");
      expect(input).toHaveAttribute("name", "email");
      expect(input).toHaveAttribute("placeholder", "name@example.com");
      expect(input).toBeRequired();
    });

    it("supports disabled state", () => {
      render(<Input label="Email" disabled />);

      expect(screen.getByRole("textbox")).toBeDisabled();
    });

    it("supports read-only state", () => {
      render(<Input label="Email" readOnly />);

      expect(screen.getByRole("textbox")).toHaveAttribute("readonly");
    });

    it("supports externally provided aria-invalid", () => {
      render(<Input aria-invalid="true" />);

      expect(screen.getByRole("textbox")).toHaveAttribute(
        "aria-invalid",
        "true",
      );
    });

    it("uses the error state when both error and aria-invalid are provided", () => {
      render(<Input error="Invalid value." aria-invalid={false} />);

      expect(screen.getByRole("textbox")).toHaveAttribute(
        "aria-invalid",
        "true",
      );
    });
  });

  describe("Value and events", () => {
    it("supports controlled values", () => {
      const handleChange = vi.fn();

      render(<Input label="Name" value="Daniel" onChange={handleChange} />);

      const input = screen.getByRole("textbox");

      expect(input).toHaveValue("Daniel");

      fireEvent.change(input, {
        target: { value: "Another name" },
      });

      expect(handleChange).toHaveBeenCalledOnce();
    });

    it("supports uncontrolled values", () => {
      render(<Input label="Name" defaultValue="Daniel" />);

      const input = screen.getByRole("textbox");

      expect(input).toHaveValue("Daniel");

      fireEvent.change(input, {
        target: { value: "Another name" },
      });

      expect(input).toHaveValue("Another name");
    });

    it("forwards the ref to the native input", () => {
      const ref = createRef<HTMLInputElement>();
      const InputWithRef = Input as ComponentType<
        ComponentProps<typeof Input> & { ref?: Ref<HTMLInputElement> }
      >;

      render(createElement(InputWithRef, { ref, label: "Name" }));

      expect(ref.current).toBe(screen.getByRole("textbox"));
    });

    it("forwards native event handlers", () => {
      const handleBlur = vi.fn();

      render(<Input label="Name" onBlur={handleBlur} />);

      fireEvent.blur(screen.getByRole("textbox"));

      expect(handleBlur).toHaveBeenCalledOnce();
    });
  });
});
