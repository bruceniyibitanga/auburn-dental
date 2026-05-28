import ServiceCard from "@/components/cards/ServiceCard";
import { featuredServices } from "@/lib/services-data";

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-36 bg-secondary/40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-text/40 mb-4">
            What We Do
          </p>
          <h2 className="font-sans text-3xl lg:text-4xl font-semibold tracking-tight text-text">
            Dental Services in Auburn
          </h2>
          <p className="mt-6 max-w-2xl text-text/60 leading-relaxed">
            From urgent toothaches to long-term smile restoration, Auburn Dental
            Care brings complete dental care into one calm, easy-to-navigate
            clinic experience.
          </p>
          <div className="w-12 h-0.5 bg-accent mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 border-t border-l border-secondary bg-primary">
          <ServiceCard
            {...featuredServices[0]}
            href={`/services/${featuredServices[0].slug}`}
            className="md:col-span-7 border-r border-b border-secondary min-h-72"
          />
          <ServiceCard
            {...featuredServices[1]}
            href={`/services/${featuredServices[1].slug}`}
            className="md:col-span-5 border-r border-b border-secondary min-h-72"
          />
          <ServiceCard
            {...featuredServices[2]}
            href={`/services/${featuredServices[2].slug}`}
            className="md:col-span-4 border-r border-b border-secondary min-h-64"
          />
          <ServiceCard
            {...featuredServices[3]}
            href={`/services/${featuredServices[3].slug}`}
            className="md:col-span-4 border-r border-b border-secondary min-h-64"
          />
          <ServiceCard
            {...featuredServices[4]}
            href={`/services/${featuredServices[4].slug}`}
            className="md:col-span-4 border-r border-b border-secondary min-h-64"
          />
          <ServiceCard
            {...featuredServices[5]}
            href={`/services/${featuredServices[5].slug}`}
            className="md:col-span-12 border-r border-b border-secondary min-h-64"
          />
        </div>
      </div>
    </section>
  );
}
