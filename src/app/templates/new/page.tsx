import { Card } from "@heroui/react";
import PageContainer from "@/components/page-container";

export default function NewTemplatePage() {
  return (
    <PageContainer
      title="New Template"
      description="Define a new analysis template."
    >
      <Card>
        <Card.Header>
          <Card.Title>Template details</Card.Title>
          <Card.Description>
            The template form will be wired up here.
          </Card.Description>
        </Card.Header>
      </Card>
    </PageContainer>
  );
}
