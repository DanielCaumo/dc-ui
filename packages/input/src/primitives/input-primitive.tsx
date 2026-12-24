import { forwardRef, type ComponentPropsWithoutRef } from "react";

export type InputPrimitiveProps = ComponentPropsWithoutRef<"input">;

export const InputPrimitive = forwardRef<HTMLInputElement, InputPrimitiveProps>(
  function InputPrimitive(props, ref) {
    return <input {...props} ref={ref} />;
  },
);

InputPrimitive.displayName = "InputPrimitive";
