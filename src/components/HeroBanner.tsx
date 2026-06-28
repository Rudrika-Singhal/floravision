import Image from "next/image";
import Button from "./Button";
import { heroSlide, testimonials } from "@/data/plants";

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7L8 5Z" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroBanner() {
  const reviewer = testimonials[0];

  return (
    <section
      id="home"
      className="relative mx-auto max-w-container px-5 pb-28 pt-4 sm:px-8 lg:px-12"
    >
      <div className="relative overflow-hidden rounded-[40px]">
        {/* Background plant image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1600&q=80"
            alt=""
            fill
            priority
            className="object-cover opacity-70"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-900/40 via-forest-900/10 to-forest-900/70" />
        </div>

        <div className="relative grid min-h-[560px] gap-10 px-2 py-10 sm:min-h-[620px] sm:px-4 lg:grid-cols-2 lg:py-16">
          {/* Left: heading + CTA */}
          <div className="flex flex-col justify-center gap-6">
            <h1 className="font-display text-5xl font-extrabold leading-[1.05] text-cream sm:text-6xl lg:text-7xl">
              Earth&apos;s Exhale
            </h1>
            <p className="max-w-md text-sm text-sand sm:text-base">
              &quot;Earth Exhale&quot; symbolizes the purity and vitality of the Earth&apos;s
              natural environment and its essential role in sustaining life.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="outline">Buy Now</Button>
              <button
                type="button"
                className="flex items-center gap-3 text-cream/90 transition-colors hover:text-leaf-light"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/70">
                  <PlayIcon />
                </span>
                <span className="font-script text-lg">Live Demo...</span>
              </button>
            </div>

            {/* Floating review card */}
            <div className="mt-6 max-w-xs rounded-[28px] border border-cream/10 bg-forest-900/60 p-5 backdrop-blur-md sm:mt-10">
              <div className="flex items-center gap-3">
                <Image
                  src={reviewer.avatar}
                  alt={reviewer.name}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-sm font-semibold text-cream">
                    {reviewer.name}
                  </p>
                  <p aria-hidden="true" className="text-xs text-leaf-light">
                    ★★★★⯨
                  </p>
                  <span className="sr-only">Rated {reviewer.rating} out of 5</span>
                </div>
              </div>
              <p className="mt-3 text-sm text-sand">
                I can&apos;t express how thrilled I am with my new natural plants! They bring
                such a fresh and vibrant energy to my home.
              </p>
            </div>
          </div>

          {/* Right: floating product card */}
          <div className="flex items-end justify-center lg:items-center lg:justify-end">
            <div className="blob-card w-full max-w-[320px] border border-cream/10 bg-forest-800/70 p-6 shadow-card backdrop-blur-md">
              <div className="relative mx-auto h-56 w-full">
                <Image
                  src={heroSlide.image}
                  alt={heroSlide.name}
                  fill
                  className="object-contain"
                  sizes="320px"
                />
              </div>
              <p className="mt-2 text-xs text-sand">{heroSlide.label}</p>
              <div className="mt-1 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-cream">
                  {heroSlide.name}
                </h3>
                <ChevronRight />
              </div>
              <Button variant="outline" className="mt-4 w-full">
                Buy Now
              </Button>
              <div className="mt-5 flex justify-center gap-1.5" role="tablist" aria-label="Hero slides">
                <span className="h-1.5 w-6 rounded-full bg-cream" role="tab" aria-selected="true" />
                <span className="h-1.5 w-1.5 rounded-full bg-cream/40" role="tab" aria-selected="false" />
                <span className="h-1.5 w-1.5 rounded-full bg-cream/40" role="tab" aria-selected="false" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
