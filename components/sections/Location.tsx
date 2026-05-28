import Button from "@/components/ui/Button";
import { business } from "@/lib/business-data";

export default function Location() {
  const mapSrc =
    "https://www.google.com/maps?q=1%2F27-29%20Mary%20St%2C%20Auburn%20NSW%202144%2C%20Australia&output=embed";

  return (
    <section id="location" className="py-24 lg:py-36 bg-secondary/40">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.2em] text-text/40 mb-4">
            Locate Us
          </p>
          <h2 className="font-sans text-3xl lg:text-4xl font-semibold tracking-tight text-text mb-6">
            Visit Auburn
            <br />
            Dental Care
          </h2>
          <address className="not-italic text-text/60 leading-relaxed mb-8">
            {business.addressLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </address>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div className="border-l-4 border-accent pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-text/40 mb-2">
                Call
              </p>
              <a
                href={business.phoneHref}
                className="font-sans text-xl font-semibold text-text hover:text-text/70"
              >
                {business.phoneDisplay}
              </a>
            </div>
            <div className="border-l-4 border-accent pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-text/40 mb-2">
                Hours
              </p>
              {business.hours.map((item) => (
                <p key={item.days} className="text-sm text-text/60">
                  {item.days}
                  <br />
                  {item.time}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button variant="accent" href="/booking">
              Make Appointment
            </Button>
            <Button variant="outline" href={business.mapHref} target="_blank">
              Get Directions
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7 min-h-[420px] border border-secondary bg-primary">
          <iframe
            src={mapSrc}
            title="Map to Auburn Dental Care"
            className="h-full min-h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
