import SectionTitle from "./SectionTitle";
import PlantCard from "./PlantCard";
import { topSellingPlants } from "@/data/plants";

export default function TopSellingPlants() {
  return (
    <section className="mx-auto max-w-container px-5 py-16 sm:px-8 lg:px-12">
      <div className="flex justify-center">
        <SectionTitle accent="gold">Our Top Selling Plants</SectionTitle>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {topSellingPlants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} variant="grid" />
        ))}
      </div>
    </section>
  );
}
