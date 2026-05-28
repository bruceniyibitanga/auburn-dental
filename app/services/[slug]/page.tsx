import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";
import Button from "@/components/ui/Button";
import { business } from "@/lib/business-data";
import { services } from "@/lib/services-data";

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {};
  }

  return {
    title: `${service.title} in Auburn NSW`,
    description: `${service.description} Book with Auburn Dental Care at ${business.address}.`,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;
  const relatedServices = services.filter((item) => item.slug !== service.slug);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} in Auburn NSW`,
    description: service.detail,
    provider: {
      "@type": "Dentist",
      name: business.name,
      telephone: business.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: "1/27-29 Mary St",
        addressLocality: "Auburn",
        addressRegion: "NSW",
        postalCode: "2144",
        addressCountry: "AU",
      },
    },
    areaServed: "Auburn NSW",
  };

  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="bg-primary py-20 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-6 text-xs uppercase tracking-[0.2em] text-text/40">
                Dental Services
              </p>
              <div className="mb-8 flex h-14 w-14 items-center justify-center border border-text/20 bg-accent text-text">
                <Icon size={30} strokeWidth={2} />
              </div>
              <h1 className="mb-6 font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-text sm:text-5xl xl:text-6xl">
                {service.title}
                <br />
                in Auburn
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-text/60">
                {service.detail}
              </p>
            </div>

            <aside className="lg:col-span-5 lg:pt-28">
              <div className="border border-secondary bg-secondary/30 p-6 lg:p-8">
                <p className="mb-4 text-xs uppercase tracking-[0.15em] text-text/40">
                  Make Appointment
                </p>
                <p className="mb-6 leading-relaxed text-text/60">
                  Speak with the clinic team about{" "}
                  {service.title.toLowerCase()}, available appointment times,
                  and the best next step for your oral health.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                  <Button variant="accent" href="/booking">
                    Request Booking
                  </Button>
                  <Button variant="outline" href={business.phoneHref}>
                    Call {business.phoneDisplay}
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="bg-secondary/40 py-20 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-text/40">
                More Treatments
              </p>
              <h2 className="font-sans text-3xl font-semibold tracking-tight text-text lg:text-4xl">
                Complete Dental Care
              </h2>
            </div>
            <div className="grid grid-cols-1 border-l border-t border-secondary bg-primary md:grid-cols-2 lg:col-span-8">
              {relatedServices.slice(0, 6).map((item) => (
                <a
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="border-b border-r border-secondary p-6 transition-colors hover:bg-secondary/30"
                >
                  <p className="font-sans text-lg font-medium text-text">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-text/60">
                    {item.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <StickyMobileCTA />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
    </>
  );
}
