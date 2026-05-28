"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { business } from "@/lib/business-data";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-primary lg:min-h-screen">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 px-6 lg:min-h-screen lg:grid-cols-12">
        <div className="order-2 flex flex-col justify-center py-16 sm:py-20 lg:order-1 lg:col-span-5 lg:py-0 lg:pr-12 xl:pr-20">
          <motion.div
            className="max-w-[520px]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-text/40">
              {business.locationLabel}
            </p>
            <h1 className="mb-6 font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-text sm:text-5xl xl:text-6xl">
              Get a Brighter
              <br />
              Smile in Auburn
            </h1>
            <p className="mb-10 max-w-md text-base leading-relaxed text-text/60">
              Honest, thorough dental care from a local Auburn clinic offering
              emergency care, children&apos;s dentistry, implants, crowns, and
              cosmetic treatments.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button variant="accent" href="/booking">
                Book Consultation
              </Button>
              <Button variant="outline" href={business.phoneHref}>
                Call {business.phoneDisplay}
              </Button>
            </div>
          </motion.div>
        </div>

        <div
          className="relative order-1 -mx-6 min-h-[52vh] w-[calc(100%+3rem)] sm:min-h-[56vh] lg:order-2 lg:col-span-7 lg:mx-0 lg:min-h-screen lg:w-[calc(100%+max(1.5rem,(100vw-1400px)/2))]"
        >
          <Image
            src="https://auburndentalcare.com.au/wp-content/uploads/2025/06/banner.jpg"
            alt="Modern dental clinic interior with state-of-the-art equipment"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, calc(58vw + 48px)"
          />
        </div>
      </div>
    </section>
  );
}
