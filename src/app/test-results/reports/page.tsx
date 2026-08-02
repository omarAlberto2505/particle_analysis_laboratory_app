import { Card } from "@heroui/react";
import PageContainer from "@/components/page-container";

export default function ReportsPage() {
  return (
    <PageContainer
      title="Reports"
      description="Generated reports across test results."
    >
      <Card>
        <Card.Header>
          <Card.Title>Reports</Card.Title>
          <Card.Description>
            Report generation will be wired up here.
          </Card.Description>
        </Card.Header>
      </Card>
    </PageContainer>
  );
}
