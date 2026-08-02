"use client";

import { cn, Disclosure } from "@heroui/react";
import { FlaskConical } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NAVIGATION,
  type NavItem,
  resolveActiveHref,
} from "@/config/navigation";

type AppSidebarProps = {
  /** Closes the mobile drawer after a navigation. */
  onNavigate?: () => void;
};

export default function AppSidebar({ onNavigate }: AppSidebarProps) {
  const pathname = usePathname();
  const activeHref = resolveActiveHref(pathname);

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-border px-5">
        <FlaskConical className="size-5 shrink-0 text-accent" />
        <span className="truncate font-semibold">Laboratory Analysis</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {NAVIGATION.map((entry) => {
          if (entry.kind === "item") {
            return (
              <NavLink
                key={entry.href}
                item={entry}
                active={entry.href === activeHref}
                onNavigate={onNavigate}
              />
            );
          }

          const SectionIcon = entry.icon;
          const containsActive = entry.children.some(
            (child) => child.href === activeHref,
          );

          return (
            <Disclosure
              key={entry.label}
              defaultExpanded={containsActive}
              className="border-none bg-transparent p-0 shadow-none"
            >
              <Disclosure.Heading>
                <Disclosure.Trigger className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-default">
                  <SectionIcon className="size-4 shrink-0 text-muted" />
                  <span className="flex-1 text-left">{entry.label}</span>
                  <Disclosure.Indicator className="size-4 shrink-0 text-muted" />
                </Disclosure.Trigger>
              </Disclosure.Heading>
              <Disclosure.Content>
                <Disclosure.Body className="mt-1 ml-5 space-y-1 border-l border-border p-0 pl-3">
                  {entry.children.map((child) => (
                    <NavLink
                      key={child.href}
                      item={child}
                      active={child.href === activeHref}
                      onNavigate={onNavigate}
                    />
                  ))}
                </Disclosure.Body>
              </Disclosure.Content>
            </Disclosure>
          );
        })}
      </nav>
    </div>
  );
}

function NavLink({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
        active
          ? "bg-accent-soft font-medium text-accent-soft-foreground"
          : "text-foreground hover:bg-default",
      )}
    >
      <Icon
        className={cn("size-4 shrink-0", active ? "text-accent" : "text-muted")}
      />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}
