import {
  Factory,
  FileText,
  FlaskConical,
  ListChecks,
  type LucideIcon,
  Plus,
  Projector,
  Server,
  SquareChartGantt,
  User,
  User2Icon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type NavSection = {
  kind: "section";
  label: string;
  icon: LucideIcon;
  children: NavItem[];
};

export type NavEntry = ({ kind: "item" } & NavItem) | NavSection;

export const NAVIGATION: NavEntry[] = [
  {
    kind: "item",
    label: "Profile",
    href: "/profile",
    icon: User,
  },
  {
    kind: "section",
    label: "Infrastructure",
    icon: Server,
    children: [
      { label: "Plants", href: "/infrastructure/plants", icon: Factory },
      { label: "Products", href: "/infrastructure/products", icon: Projector },
    ],
  },
  {
    kind: "section",
    label: "Templates",
    icon: FileText,
    children: [
      { label: "All Templates", href: "/templates", icon: ListChecks },
      { label: "New Template", href: "/templates/new", icon: Plus },
      {
        label: "Change Ownership",
        href: "/templates/ownership",
        icon: User2Icon,
      },
    ],
  },
  {
    kind: "section",
    label: "Test Results",
    icon: FlaskConical,
    children: [
      { label: "All Results", href: "/test-results", icon: ListChecks },
      {
        label: "Reports",
        href: "/test-results/reports",
        icon: SquareChartGantt,
      },
      { label: "New Test Result", href: "/test-results/new", icon: Plus },
      {
        label: "Change Ownership",
        href: "/test-results/ownership",
        icon: User2Icon,
      },
    ],
  },
];

const ALL_HREFS = NAVIGATION.flatMap((entry) =>
  entry.kind === "item"
    ? [entry.href]
    : entry.children.map((child) => child.href),
);

export function resolveActiveHref(pathname: string): string | undefined {
  console.log(ALL_HREFS, pathname);

  return ALL_HREFS.find((ref) => ref.includes(pathname));
}

export function resolveActiveTitle(pathname: string): string {
  const activeHref = resolveActiveHref(pathname);
  if (!activeHref) {
    return "Laboratory Analysis";
  }

  for (const entry of NAVIGATION) {
    if (entry.kind === "item" && entry.href === activeHref) {
      return entry.label;
    }
    if (entry.kind === "section") {
      const child = entry.children.find((c) => c.href === activeHref);
      if (child) {
        return `${entry.label} · ${child.label}`;
      }
    }
  }

  return "Laboratory Analysis";
}
