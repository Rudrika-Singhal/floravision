import Image from "next/image";
import { Plant } from "@/data/plants";

function BagOutlineIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 8h12l-1 12H7L6 8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 8a3 3 0 1 1 6 0" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

interface PlantCardProps {
  plant: Plant;
  variant?: "grid" | "wide";
  imageSide?: "left" | "right";
}

export default function PlantCard({
  plant,
  variant = "grid",
  imageSide = "left",
}: PlantCardProps) {
  if (variant === "wide") {
    const imageBlock = (
      <div className="relative h-48 w-48 flex-shrink-0 sm:h-60 sm:w-60">
        <Image
          src={plant.image}
          alt={plant.name}
          fill
          className="object-contain drop-shadow-2xl"
          sizes="240px"
        />
      </div>
    );

    const textBlock = (
      <div className="flex flex-1 flex-col gap-3 px-2 sm:px-4">
        <h3 className="font-display text-xl font-semibold text-cream sm:text-2xl">
          {plant.name}
        </h3>
        <p className="max-w-md text-sm text-sand">{plant.description}</p>
        <p className="font-display text-xl font-bold text-cream">Rs. {plant.price}/-</p>
        <div className="mt-1 flex items-center gap-3">
          <button className="rounded-full border border-cream/70 px-6 py-2.5 font-display text-sm font-medium text-cream transition-colors hover:bg-cream hover:text-forest-950">
            Explore
          </button>
          <button
            aria-label={`Add ${plant.name} to bag`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/70 text-cream transition-colors hover:bg-cream hover:text-forest-950"
          >
            <BagOutlineIcon />
          </button>
        </div>
      </div>
    );

    return (
      <div className="blob-card flex min-h-[220px] flex-col items-center gap-6 border border-cream/10 bg-forest-700/50 p-6 backdrop-blur-sm sm:flex-row sm:gap-4 sm:p-8">
        {imageSide === "left" ? (
          <>
            {imageBlock}
            {textBlock}
          </>
        ) : (
          <>
            {textBlock}
            {imageBlock}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="blob-card flex h-full flex-col items-center border border-cream/10 bg-forest-700/40 p-6 text-center transition-transform duration-300 hover:-translate-y-1.5 hover:bg-forest-600/50">
      <div className="relative h-40 w-40">
        <Image
          src={plant.image}
          alt={plant.name}
          fill
          className="object-contain drop-shadow-xl"
          sizes="160px"
        />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-cream">{plant.name}</h3>
      <p className="mt-2 text-sm text-sand">{plant.description}</p>
      <div className="mt-4 flex w-full items-center justify-between">
        <span className="font-display text-lg font-bold text-cream">Rs. {plant.price}/-</span>
        <button
          aria-label={`Add ${plant.name} to bag`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/70 text-cream transition-colors hover:bg-cream hover:text-forest-950"
        >
          <BagOutlineIcon />
        </button>
      </div>
    </div>
  );
}
