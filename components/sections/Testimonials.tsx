import { testimonials } from "@/lib/business-data";

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 lg:py-36 bg-primary">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-text/40 mb-4">
              Patient Reviews
            </p>
            <h2 className="font-sans text-3xl lg:text-4xl font-semibold tracking-tight text-text">
              Trust Already
              <br />
              Earned Locally
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 border-t border-l border-secondary">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.author}
                className="border-r border-b border-secondary p-6 lg:p-10"
              >
                <blockquote className="text-lg leading-relaxed text-text/70">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 text-xs uppercase tracking-[0.15em] text-text/40">
                  {testimonial.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
