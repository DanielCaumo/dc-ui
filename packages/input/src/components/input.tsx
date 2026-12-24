import { useId, type ReactNode } from "react";

import { InputPrimitive, type InputPrimitiveProps } from "../primitives";

import "./input.css";

export type InputSize = "sm" | "md" | "lg";

export type InputVariant = "outline" | "filled";

export interface InputProps extends Omit<
  InputPrimitiveProps,
  "size" | "className"
> {
  /**
   * Visible label associated with the input.
   */
  label?: ReactNode;

  /**
   * Supporting text displayed below the input.
   */
  description?: ReactNode;

  /**
   * Error message displayed below the input.
   * When provided, the input is marked as invalid.
   */
  error?: ReactNode;

  /**
   * Visual size of the input.
   * @default "md"
   */
  size?: InputSize;

  /**
   * Visual appearance of the input.
   * @default "outline"
   */
  variant?: InputVariant;

  /**
   * Class applied to the component root.
   */
  className?: string;

  /**
   * Class applied directly to the native input.
   */
  inputClassName?: string;
}

function hasContent(value: ReactNode): boolean {
  return value !== undefined && value !== null && value !== false;
}

export function Input({
  id,
  label,
  description,
  error,
  size = "md",
  variant = "outline",
  className,
  inputClassName,
  required,
  disabled,
  readOnly,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  "aria-errormessage": ariaErrorMessage,
  ...inputProps
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const descriptionId = `${inputId}-description`;
  const errorId = `${inputId}-error`;

  const hasDescription = hasContent(description);
  const hasError = hasContent(error);

  const describedBy =
    [
      ariaDescribedBy,
      hasDescription ? descriptionId : undefined,
      hasError ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const rootClassName = [
    "dc-input",
    `dc-input--${size}`,
    `dc-input--${variant}`,
    hasError || ariaInvalid === true || ariaInvalid === "true"
      ? "dc-input--invalid"
      : undefined,
    disabled ? "dc-input--disabled" : undefined,
    readOnly ? "dc-input--readonly" : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={rootClassName}
      data-invalid={hasError || undefined}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
    >
      {label != null && (
        <label className="dc-input__label" htmlFor={inputId}>
          {label}
          {required && (
            <span className="dc-input__required" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
      )}

      <InputPrimitive
        {...inputProps}
        id={inputId}
        className={["dc-input__field", inputClassName]
          .filter(Boolean)
          .join(" ")}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        aria-describedby={describedBy}
        aria-invalid={hasError ? true : ariaInvalid}
        aria-errormessage={hasError ? errorId : ariaErrorMessage}
      />

      {hasDescription && (
        <div className="dc-input__description" id={descriptionId}>
          {description}
        </div>
      )}

      {hasError && (
        <div className="dc-input__error" id={errorId} aria-live="polite">
          {error}
        </div>
      )}
    </div>
  );
}

Input.displayName = "Input";
