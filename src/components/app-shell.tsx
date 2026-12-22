import { Sidebar } from "@cloudflare/kumo";

import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/header";
import { Main } from "@/components/main";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <Sidebar.Provider className="min-h-dvh">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <Main>{children}</Main>
      </div>
    </Sidebar.Provider>
  );
}
