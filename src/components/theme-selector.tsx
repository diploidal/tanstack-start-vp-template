import { Button, DropdownMenu } from "@cloudflare/kumo";
import type { Icon } from "@phosphor-icons/react";
import { MonitorIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useHydrated, useTheme } from "@wrksz/themes/client";

import { isThemeOption } from "@/lib/theme";
import type { ThemeOption } from "@/lib/theme";

const themeOptions = {
  light: { label: "Light", icon: SunIcon },
  dark: { label: "Dark", icon: MoonIcon },
  system: { label: "System", icon: MonitorIcon },
} satisfies Record<ThemeOption, { label: string; icon: Icon }>;

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const isHydrated = useHydrated();
  // Theme is unknown on the server - show the default until hydrated to avoid a mismatch
  const selectedTheme = isHydrated && isThemeOption(theme) ? theme : "system";

  const handleValueChange = (nextTheme: unknown) => {
    if (!isThemeOption(nextTheme)) return;
    setTheme(nextTheme);
  };

  return (
    <DropdownMenu>
      <DropdownMenu.Trigger
        render={
          <Button
            variant="ghost"
            shape="square"
            icon={themeOptions[selectedTheme].icon}
            aria-label="Theme"
          />
        }
      />
      <DropdownMenu.Content>
        <DropdownMenu.RadioGroup value={selectedTheme} onValueChange={handleValueChange}>
          {Object.entries(themeOptions).map(([value, { label, icon }]) => (
            <DropdownMenu.RadioItem key={value} value={value} icon={icon} closeOnClick>
              {label}
              <DropdownMenu.RadioItemIndicator />
            </DropdownMenu.RadioItem>
          ))}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
