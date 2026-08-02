import { Card } from "@heroui/react";
import PageContainer from "@/components/page-container";

export default function TestResultsPage() {
  return (
    <PageContainer
      title="All Results"
      description="Results produced by the analyzer."
    >
      <Card>
        <Card.Header>
          <Card.Title>Results</Card.Title>
          <Card.Description>
            The results table will be wired up here.
          </Card.Description>
        </Card.Header>
      </Card>
    </PageContainer>
  );
}
