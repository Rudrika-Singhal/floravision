import Image from "next/image";
import { Testimonial } from "@/data/plants";

function Star({ fill }: { fill: "full" | "half" | "empty" }) {
  const id = `half-${Math.random().toString(36).slice(2)}`;
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop offset="50%" stopColor="#F2C744" />
          <stop offset="50%" stopColor="transparent" />
        </linearGradient>
      </defs>
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z"
        fill={fill === "full" ? "#F2C744" : fill === "half" ? `url(#${id})` : "none"}
        stroke="#F2C744"
        strokeWidth="1"
      />
    </svg>
  );
}

function StarRating({ rating }: { rating: number }) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const remainder = rating - i;
    if (remainder >= 1) return "full";
    if (remainder >= 0.5) return "half";
    return "empty";
  }) as ("full" | "half" | "empty")[];

  return (
    <div className="flex items-center gap-0.5">
      {stars.map((fill, i) => (
        <Star key={i} fill={fill} />
      ))}
      <span className="sr-only">Rated {rating} out of 5</span>
    </div>
  );
}

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="blob-card flex h-full flex-col gap-4 border border-cream/10 bg-forest-700/45 p-7">
      <div className="flex items-center gap-3">
        <Image
          src={testimonial.avatar}
          alt=""
          width={48}
          height={48}
          className="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <figcaption className="font-display text-base font-semibold text-cream">
            {testimonial.name}
          </figcaption>
          <StarRating rating={testimonial.rating} />
        </div>
      </div>
      <blockquote className="text-sm leading-relaxed text-sand">
        {testimonial.quote}
      </blockquote>
    </figure>
  );
}
