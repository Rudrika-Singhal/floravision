"use client";

import { useState } from "react";
import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { o2Slides } from "@/data/plants";

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 6l-6 6 6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

const TOTAL_SLIDES = 4;

export default function O2Section() {
  const [index, setIndex] = useState(0);
  const slide = o2Slides[0];

  const goPrev = () => setIndex((i) => (i - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  const goNext = () => setIndex((i) => (i + 1) % TOTAL_SLIDES);

  return (
    <section id="o2" className="mx-auto max-w-container px-5 py-20 sm:px-8 lg:px-12">
      <div className="flex justify-center">
        <SectionTitle accent="leaf">Our Best o2</SectionTitle>
      </div>

      <div className="blob-card mt-12 flex flex-col items-center gap-10 border border-cream/10 bg-forest-700/40 p-8 sm:p-12 lg:flex-row">
        <div className="relative h-64 w-64 flex-shrink-0 sm:h-80 sm:w-80">
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-contain drop-shadow-2xl"
            sizes="320px"
          />
        </div>

        <div className="flex-1">
          <h3 className="font-display text-2xl font-semibold text-cream sm:text-3xl">
            {slide.title}
          </h3>
          <div className="mt-5 flex flex-col gap-4 text-sm text-sand sm:text-base">
            {slide.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-7 flex items-center gap-6">
            <button className="rounded-full border border-cream/70 px-6 py-2.5 font-display text-sm font-medium text-cream transition-colors hover:bg-cream hover:text-forest-950">
              Explore
            </button>

            <div className="flex items-center gap-3 text-cream/80">
              <button
                aria-label="Previous O2 plant"
                onClick={goPrev}
                className="transition-colors hover:text-leaf-light"
              >
                <ChevronLeft />
              </button>
              <span className="font-display text-sm">
                <span className="font-semibold text-cream">
                  0{index + 1}
                </span>
                /0{TOTAL_SLIDES}
              </span>
              <button
                aria-label="Next O2 plant"
                onClick={goNext}
                className="transition-colors hover:text-leaf-light"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-1.5" role="tablist" aria-label="O2 slides">
        {Array.from({ length: 3 }).map((_, i) => (
          <span
            key={i}
            role="tab"
            aria-selected={i === 0}
            className={`h-1.5 rounded-full transition-all ${
              i === 0 ? "w-6 bg-cream" : "w-1.5 bg-cream/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
