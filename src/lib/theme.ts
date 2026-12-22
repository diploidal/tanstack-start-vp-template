import type { ThemeProviderProps } from "@wrksz/themes";

export const themes = ["light", "dark", "system"] as const;

export type ThemeOption = (typeof themes)[number];

export const isThemeOption = (value: unknown): value is ThemeOption =>
  themes.some((theme) => theme === value);

// Shared by ThemeScript and ThemeProvider - the docs require both to use the same config
export const themeConfig = {
  attribute: "data-mode",
  // Match Kumo's `bg-kumo-canvas`
  themeColor: { light: "#fbfbfb", dark: "#030303" },
} satisfies Omit<ThemeProviderProps, "children">;
