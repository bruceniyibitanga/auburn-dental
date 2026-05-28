import Button from "@/components/ui/Button";
import { business } from "@/lib/business-data";

export default function ContactCTA() {
  return (
    <section id="contact" className="bg-secondary/50 py-24 lg:py-36">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.2em] text-text/40 mb-4">
            Get in Touch
          </p>
          <h2 className="font-sans text-3xl lg:text-4xl font-semibold tracking-tight text-text mb-4">
            Book Your Consultation
          </h2>
          <p className="text-text/60 leading-relaxed max-w-lg">
            Interested in improving your oral health or dealing with a
            toothache? Call Auburn Dental Care or request an appointment online.
          </p>
          <a
            href={business.phoneHref}
            className="mt-6 inline-block font-sans text-2xl font-semibold text-text tracking-tight hover:text-text/70"
          >
            {business.phoneDisplay}
          </a>
        </div>
        <div className="lg:col-span-5 flex flex-col gap-4 sm:flex-row lg:justify-end">
          <Button variant="accent" href="/booking">
            Book Online
          </Button>
          <Button variant="outline" href={business.emailHref}>
            Email Clinic
          </Button>
        </div>
      </div>
    </section>
  );
}
