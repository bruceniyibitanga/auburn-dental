import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";
import Button from "@/components/ui/Button";
import { business } from "@/lib/business-data";
import { services } from "@/lib/services-data";

const appointmentTypes = services.map((service) => service.title);

export const metadata = {
  title: "Book Online | Auburn Dental Care",
  description:
    "Request an appointment with Auburn Dental Care for children's dentistry, emergency care, crowns, implants, cosmetic dentistry, and teeth whitening in Auburn NSW.",
};

export default function BookingPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="overflow-hidden bg-primary lg:min-h-[calc(100vh-4rem)]">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 px-6 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-12">
            <div className="order-2 flex flex-col justify-center py-16 sm:py-20 lg:order-1 lg:col-span-5 lg:py-0 lg:pr-12 xl:pr-20">
              <div className="max-w-[520px]">
                <p className="mb-6 text-xs uppercase tracking-[0.2em] text-text/40">
                  Make Appointment
                </p>
                <h1 className="mb-6 font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-text sm:text-5xl xl:text-6xl">
                  Plan Your
                  <br />
                  Next Visit
                </h1>
                <p className="mb-10 max-w-md text-base leading-relaxed text-text/60">
                  Tell us what you need and our team will confirm the best
                  available appointment. For urgent pain or trauma, call us
                  directly.
                </p>
                <div className="border-l-4 border-accent pl-6">
                  <a
                    href={business.phoneHref}
                    className="font-sans text-2xl font-semibold tracking-tight text-text hover:text-text/70"
                  >
                    {business.phoneDisplay}
                  </a>
                  <p className="mt-2 text-sm text-text/50">
                    {business.hours[0].days}. {business.hours[0].time}.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative order-1 -mx-6 min-h-[52vh] w-[calc(100%+3rem)] sm:min-h-[56vh] lg:order-2 lg:col-span-7 lg:mx-0 lg:min-h-full lg:w-[calc(100%+max(1.5rem,(100vw-1400px)/2))]">
              <Image
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1400&q=80"
                alt="Dental practitioner preparing a treatment room"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, calc(58vw + 48px)"
              />
            </div>
          </div>
        </section>

        <section className="bg-secondary/40 py-16 sm:py-20 lg:py-36">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-text/40">
                Appointment Request
              </p>
              <h2 className="mb-6 font-sans text-3xl font-semibold tracking-tight text-text sm:text-4xl">
                A Calmer Way to Schedule
              </h2>
              <p className="leading-relaxed text-text/60">
                Request a preferred appointment time and the clinic team will
                follow up to confirm availability. You can also call directly
                for urgent dental concerns.
              </p>
            </div>

            <form className="grid gap-6 bg-primary p-6 lg:col-span-8 lg:grid-cols-2 lg:p-12">
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-text/40">
                  Full Name
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  className="w-full border border-secondary bg-primary px-4 py-3 text-text outline-none transition-colors focus:border-accent"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-text/40">
                  Phone
                </span>
                <input
                  name="phone"
                  type="tel"
                  required
                  className="w-full border border-secondary bg-primary px-4 py-3 text-text outline-none transition-colors focus:border-accent"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-text/40">
                  Email
                </span>
                <input
                  name="email"
                  type="email"
                  className="w-full border border-secondary bg-primary px-4 py-3 text-text outline-none transition-colors focus:border-accent"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-text/40">
                  Preferred Date
                </span>
                <input
                  name="date"
                  type="date"
                  className="w-full border border-secondary bg-primary px-4 py-3 text-text outline-none transition-colors focus:border-accent"
                />
              </label>

              <label className="block lg:col-span-2">
                <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-text/40">
                  Appointment Type
                </span>
                <select
                  name="appointmentType"
                  className="w-full border border-secondary bg-primary px-4 py-3 text-text outline-none transition-colors focus:border-accent"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {appointmentTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block lg:col-span-2">
                <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-text/40">
                  Notes
                </span>
                <textarea
                  name="notes"
                  rows={5}
                  className="w-full resize-none border border-secondary bg-primary px-4 py-3 text-text outline-none transition-colors focus:border-accent"
                  placeholder="Tell us briefly what you need help with."
                />
              </label>

              <div className="flex flex-col gap-4 border-t border-secondary pt-6 lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
                <p className="max-w-md text-sm leading-relaxed text-text/50">
                  Appointment requests are reviewed by the clinic team before
                  confirmation. For urgent pain, call {business.phoneDisplay}.
                </p>
                <Button type="submit" variant="accent" className="w-full sm:w-auto">
                  Request Booking
                </Button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <StickyMobileCTA />
      <Footer />
    </>
  );
}
