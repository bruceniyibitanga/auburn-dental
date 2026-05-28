import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import EditorialIntro from "@/components/sections/EditorialIntro";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import TrustBar from "@/components/sections/TrustBar";
import ContactCTA from "@/components/sections/ContactCTA";
import Testimonials from "@/components/sections/Testimonials";
import Location from "@/components/sections/Location";
import FAQ from "@/components/sections/FAQ";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";
import { business, faqs } from "@/lib/business-data";
import { services } from "@/lib/services-data";

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: business.name,
    url: business.siteUrl,
    telephone: business.phoneDisplay,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1/27-29 Mary St",
      addressLocality: "Auburn",
      addressRegion: "NSW",
      postalCode: "2144",
      addressCountry: "AU",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      },
    ],
    medicalSpecialty: "Dentistry",
    areaServed: "Auburn NSW",
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <EditorialIntro />
        <Services />
        <About />
        <TrustBar />
        <Testimonials />
        <Location />
        <FAQ />
        <ContactCTA />
      </main>
      <StickyMobileCTA />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
