"use client";

import { Drawer } from "@heroui/react";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { type ReactNode, useState } from "react";
import AppSidebar from "@/components/app-sidebar";
import { resolveActiveTitle } from "@/config/navigation";

export default function AppShell({ children }: { children: ReactNode }) {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <aside className="sticky top-0 hidden h-dvh w-68 shrink-0 border-r border-border bg-surface md:block">
        <AppSidebar />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-surface px-4 sm:px-6">
          <Drawer isOpen={isDrawerOpen} onOpenChange={setDrawerOpen}>
            <Drawer.Trigger
              aria-label="Open navigation"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-foreground hover:bg-default md:hidden"
            >
              <Menu className="size-5" />
            </Drawer.Trigger>
            <Drawer.Backdrop>
              <Drawer.Content
                placement="left"
                className="w-68 max-w-[85vw] bg-surface p-0"
              >
                <Drawer.Dialog aria-label="Navigation" className="h-full p-0">
                  <AppSidebar onNavigate={() => setDrawerOpen(false)} />
                </Drawer.Dialog>
              </Drawer.Content>
            </Drawer.Backdrop>
          </Drawer>

          <h1 className="truncate text-base font-semibold">
            {resolveActiveTitle(pathname)}
          </h1>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
