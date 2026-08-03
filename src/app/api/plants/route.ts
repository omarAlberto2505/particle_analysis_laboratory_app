import type { Plant } from "@/types/plants";

// Fake plants data
const plants: Plant[] = [
  { id: 1, plant_name: "Plant one", disabled: false },
  { id: 2, plant_name: "Plant two", disabled: false },
  { id: 3, plant_name: "Plant three", disabled: false },
];

export async function GET(request: Request) {
  return new Response(JSON.stringify(plants), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
