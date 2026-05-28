import { business } from "@/lib/business-data";

export default function Footer() {
  return (
    <footer className="border-t border-secondary bg-primary">
      <div className="max-w-[1400px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <p className="font-sans font-semibold text-text text-lg tracking-tight mb-4">
            {business.name}
          </p>
          <address className="not-italic text-sm text-text/50 leading-relaxed">
            {business.addressLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </address>
          <div className="text-sm text-text/50 mt-3 space-y-1">
            <p>
              <a href={business.phoneHref} className="hover:text-text">
                {business.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={business.emailHref} className="hover:text-text">
                {business.email}
              </a>
            </p>
          </div>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs uppercase tracking-[0.15em] text-text/40 mb-4">
            Hours
          </p>
          <ul className="text-sm text-text/50 space-y-1">
            {business.hours.map((item) => (
              <li key={item.days}>
                {item.days}: {item.time}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.15em] text-text/40 mb-4">
            Quick Links
          </p>
          <ul className="text-sm text-text/50 space-y-1">
            <li>
              <a
                href="#services"
                className="hover:text-text transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-text transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-text transition-colors">
                Contact
              </a>
            </li>
            <li>
              <a
                href={business.mapHref}
                className="hover:text-text transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                Directions
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-secondary">
        <div className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text/30">
            &copy; {new Date().getFullYear()} {business.name}. All rights
            reserved.
          </p>
          <p className="text-xs text-text/30">Built by Xenova</p>
        </div>
      </div>
    </footer>
  );
}
