import { cloneElement, isValidElement, type ReactElement } from "react";

export type DcTheme = string;
export type DcAppearance = "light" | "dark";

export interface ThemeProviderProps {
  theme: DcTheme;
  appearance: DcAppearance;
  children: ReactElement<{
    "data-dc-theme"?: string;
    "data-dc-appearance"?: string;
  }>;
}

export function ThemeProvider({
  theme,
  appearance,
  children,
}: ThemeProviderProps) {
  if (!isValidElement(children)) {
    throw new Error(
      "ThemeProvider requires a single valid React element as its child.",
    );
  }

  return cloneElement(children, {
    "data-dc-theme": theme,
    "data-dc-appearance": appearance,
  });
}
