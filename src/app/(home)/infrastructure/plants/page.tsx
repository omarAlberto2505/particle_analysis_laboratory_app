"use client";

import { Chip } from "@heroui/react";
import { Pencil, Power, Trash2 } from "lucide-react";
import { useState } from "react";
import type { SortDescriptor } from "react-aria-components";
import useSWR from "swr";
import DataGrid from "@/components/DataGrid";
import PageContainer from "@/components/page-container";
import { fetcher } from "@/config/fetch";
import type { Plant } from "@/types/plants";

export default function PlantsPage() {
  const { data: plants, error, isLoading } = useSWR<Plant[]>("/api/plants", fetcher);
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: "plant_name",
    direction: "ascending",
  });

  if (error) {
    return <div>failed to load</div>;
  }

  const sorted = sortPlants(plants, sortDescriptor);

  return (
    <PageContainer title="Plants" description="Add plants">
      <DataGrid<Plant>
        aria-label="Plants"
        columns={[
          { key: "plant_name", header: "Plant", allowsSorting: true },
          {
            key: "disabled",
            header: "Status",
            allowsSorting: true,
            getTextValue: (plant) => (plant.disabled ? "Disabled" : "Active"),
            renderCell: (plant) => (
              <Chip
                color={plant.disabled ? "default" : "success"}
                size="sm"
                variant="soft"
              >
                {plant.disabled ? "Disabled" : "Active"}
              </Chip>
            ),
          },
        ]}
        data={sorted}
        isLoading={isLoading}
        onSortChange={setSortDescriptor}
        rowActions={[
          {
            key: "edit",
            label: "Edit",
            icon: <Pencil className="size-4" />,
            onAction: (plant) => console.log("edit", plant),
          },
          {
            key: "toggle",
            label: "Toggle availability",
            icon: <Power className="size-4" />,
            onAction: (plant) => console.log("toggle", plant),
          },
          {
            key: "delete",
            label: "Delete",
            icon: <Trash2 className="size-4" />,
            variant: "danger",
            onAction: (plant) => console.log("delete", plant),
          },
        ]}
        sortDescriptor={sortDescriptor}
      />
    </PageContainer>
  );
}

function sortPlants(
  plants: Plant[] | undefined,
  { column, direction }: SortDescriptor,
): Plant[] | undefined {
  if (!plants || !column) {
    return plants;
  }

  return [...plants].sort((a, b) => {
    const left = a[column as keyof Plant];
    const right = b[column as keyof Plant];
    const compared = String(left).localeCompare(String(right), undefined, {
      numeric: true,
    });
    return direction === "descending" ? -compared : compared;
  });
}
