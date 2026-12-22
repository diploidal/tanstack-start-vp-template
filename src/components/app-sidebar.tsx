import { CloudflareLogo, PoweredByCloudflare, Sidebar, useSidebar } from "@cloudflare/kumo";
import type { Icon } from "@phosphor-icons/react";
import { ClockIcon, HouseIcon } from "@phosphor-icons/react";
import { Link, useLocation } from "@tanstack/react-router";

import type { FileRoutesByTo } from "@/routeTree.gen";

const navItems = [
  { to: "/", label: "Home", icon: HouseIcon },
  { to: "/query-example", label: "Query example", icon: ClockIcon },
] satisfies Array<{ to: keyof FileRoutesByTo; label: string; icon: Icon }>;

export function AppSidebar() {
  const { isMobile, setOpenMobile, state } = useSidebar();
  const pathname = useLocation({ select: (location) => location.pathname });

  const isCollapsed = !isMobile && state === "collapsed";

  const closeMobileSidebar = () => setOpenMobile(false);

  return (
    // The server always renders the desktop sidebar - hide it on phones until Kumo swaps in the mobile one
    <Sidebar className="max-md:not-data-mobile:hidden md:sticky md:top-0 md:h-dvh">
      <Sidebar.Header>
        <Link
          to="/"
          className="flex items-center gap-3 px-2 font-medium"
          onClick={closeMobileSidebar}
        >
          <img src="/favicon-light.svg" alt="" width={18} height={18} className="shrink-0" />
          <span className="md:group-data-[state=collapsed]/sidebar:sr-only">Tanstack Start</span>
        </Link>
      </Sidebar.Header>
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.Menu>
            {navItems.map(({ to, label, icon }) => (
              <Sidebar.MenuButton
                key={to}
                href={to}
                icon={icon}
                tooltip={label}
                active={pathname === to || pathname.startsWith(`${to}/`)}
                onClick={closeMobileSidebar}
              >
                {label}
              </Sidebar.MenuButton>
            ))}
          </Sidebar.Menu>
        </Sidebar.Group>
      </Sidebar.Content>
      <Sidebar.Footer>
        {isCollapsed ? (
          <a
            href="https://www.cloudflare.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Powered by Cloudflare"
          >
            <CloudflareLogo variant="glyph" className="w-8" />
          </a>
        ) : (
          <PoweredByCloudflare />
        )}
      </Sidebar.Footer>
    </Sidebar>
  );
}
