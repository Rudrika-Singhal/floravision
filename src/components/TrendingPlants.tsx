import SectionTitle from "./SectionTitle";
import PlantCard from "./PlantCard";
import { trendingPlants } from "@/data/plants";

export default function TrendingPlants() {
  return (
    <section id="plants" className="mx-auto max-w-container px-5 py-16 sm:px-8 lg:px-12">
      <div className="flex justify-center">
        <SectionTitle accent="gold">Our Trendy plants</SectionTitle>
      </div>

      <div className="mt-12 flex flex-col gap-8">
        {trendingPlants.map((plant, i) => (
          <PlantCard
            key={plant.id}
            plant={plant}
            variant="wide"
            imageSide={i % 2 === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </section>
  );
}
