import type { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import { HeadContent, Scripts, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { ClientThemeProvider } from "@wrksz/themes/client";
import { ThemeScript } from "@wrksz/themes/script";

import { ErrorBoundary } from "@/components/error-boundary";
import { Footer } from "@/components/footer";
import { KumoProvider } from "@/components/kumo-provider";
import { Main } from "@/components/main";
import { Nav } from "@/components/nav";
import { NotFound } from "@/components/not-found";
import { themeConfig } from "@/lib/theme";
import appCss from "../globals.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "TanStack Start Vite+ Starter",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon-light.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon-dark.svg",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  }),
  notFoundComponent: NotFound,
  errorComponent: ErrorBoundary,
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Must be in <head> so the theme applies before first paint */}
        <ThemeScript {...themeConfig} />
        <HeadContent />
      </head>
      <body>
        <ClientThemeProvider {...themeConfig}>
          <KumoProvider>
            {/* `isolate` keeps Kumo popups, portaled to <body>, above the app */}
            <div className="isolate grid min-h-dvh grid-rows-[auto_1fr_auto]">
              <Nav />
              <Main>{children}</Main>
              <Footer />
            </div>
          </KumoProvider>
        </ClientThemeProvider>
        <TanStackDevtools
          config={{
            position: "bottom-right",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
            {
              name: "Tanstack Query",
              render: <ReactQueryDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
