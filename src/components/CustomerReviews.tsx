import SectionTitle from "./SectionTitle";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "@/data/plants";

export default function CustomerReviews() {
  return (
    <section id="reviews" className="mx-auto max-w-container px-5 py-16 sm:px-8 lg:px-12">
      <div className="flex justify-center">
        <SectionTitle accent="gold">Customer Review</SectionTitle>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>
    </section>
  );
}
