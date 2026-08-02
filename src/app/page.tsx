import { Card } from "@heroui/react";
import Link from "next/link";
import PageContainer from "@/components/page-container";
import { NAVIGATION } from "@/config/navigation";

export default function HomePage() {
  return (
    <PageContainer
      title="Overview"
      description="Jump into an area of the laboratory analysis console."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {NAVIGATION.map((entry) => {
          const Icon = entry.icon;
          const href =
            entry.kind === "item" ? entry.href : entry.children[0].href;

          return (
            <Link key={entry.label} href={href} className="block">
              <Card className="h-full transition-colors hover:bg-surface-secondary">
                <Card.Header>
                  <Icon className="mb-2 size-5 text-accent" />
                  <Card.Title>{entry.label}</Card.Title>
                  <Card.Description>
                    {entry.kind === "item"
                      ? `Open ${entry.label.toLowerCase()}`
                      : entry.children.map((child) => child.label).join(" · ")}
                  </Card.Description>
                </Card.Header>
              </Card>
            </Link>
          );
        })}
      </div>
    </PageContainer>
  );
}
