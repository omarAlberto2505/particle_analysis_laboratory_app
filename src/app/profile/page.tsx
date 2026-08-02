import { Card } from "@heroui/react";
import PageContainer from "@/components/page-container";

export default function ProfilePage() {
  return (
    <PageContainer
      title="Profile"
      description="Account details and preferences."
    >
      <Card>
        <Card.Header>
          <Card.Title>Account</Card.Title>
          <Card.Description>
            Profile fields will be wired up here.
          </Card.Description>
        </Card.Header>
      </Card>
    </PageContainer>
  );
}
