import { Card } from "@heroui/react";
import PageContainer from "@/components/page-container";

export default function TemplatesPage() {
  return (
    <PageContainer
      title="All Templates"
      description="Analysis templates available to the lab."
    >
      <Card>
        <Card.Header>
          <Card.Title>Templates</Card.Title>
          <Card.Description>
            The template list will be wired up here.
          </Card.Description>
        </Card.Header>
      </Card>
    </PageContainer>
  );
}
