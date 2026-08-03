import { Card } from "@heroui/react";
import PageContainer from "@/components/page-container";

export default function InfrastructurePage() {
  return (
    <PageContainer
      title="Infrastructure"
      description="Instruments, environments and connected services."
    >
      <Card>
        <Card.Header>
          <Card.Title>Resources</Card.Title>
          <Card.Description>
            Infrastructure inventory will be wired up here.
          </Card.Description>
        </Card.Header>
      </Card>
    </PageContainer>
  );
}
