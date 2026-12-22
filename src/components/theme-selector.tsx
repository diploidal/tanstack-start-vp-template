import { Radio } from "@cloudflare/kumo";
import type { Icon } from "@phosphor-icons/react";
import { MonitorIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useHydrated, useTheme } from "@wrksz/themes/client";

import { isThemeOption } from "@/lib/theme";
import type { ThemeOption } from "@/lib/theme";

const themeOptions = [
  { value: "light", label: "Light", Icon: SunIcon },
  { value: "dark", label: "Dark", Icon: MoonIcon },
  { value: "system", label: "System", Icon: MonitorIcon },
] satisfies Array<{ value: ThemeOption; label: string; Icon: Icon }>;

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const isHydrated = useHydrated();
  // Theme is unknown on the server - keep nothing selected until hydrated to avoid a mismatch
  const selectedTheme = isHydrated && theme ? theme : "";

  const handleValueChange = (nextTheme: string) => {
    if (!isThemeOption(nextTheme)) return;
    setTheme(nextTheme);
  };

  return (
    <Radio.Group appearance="segmented" value={selectedTheme} onValueChange={handleValueChange}>
      <Radio.Legend className="sr-only">Theme</Radio.Legend>
      {themeOptions.map(({ value, label, Icon }) => (
        <Radio.Item
          key={value}
          value={value}
          label={
            <>
              <Icon size={16} aria-hidden />
              <span className="sr-only">{label}</span>
            </>
          }
        />
      ))}
    </Radio.Group>
  );
}
