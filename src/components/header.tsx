import { Sidebar, useSidebar } from "@cloudflare/kumo";

import { ThemeSelector } from "@/components/theme-selector";

export function Header() {
  const { isMobile, open, openMobile } = useSidebar();
  // Kumo's trigger only reports the desktop state
  const isSidebarOpen = isMobile ? openMobile : open;

  return (
    // Same height as `Sidebar.Header` so the borders line up
    <header className="sticky top-0 z-10 flex h-[58px] shrink-0 items-center justify-between border-b border-kumo-line bg-kumo-canvas px-4">
      <Sidebar.Trigger
        aria-expanded={isSidebarOpen}
        aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
      />
      <ThemeSelector />
    </header>
  );
}
