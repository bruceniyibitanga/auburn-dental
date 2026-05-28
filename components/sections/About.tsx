import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-36">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0">
        <div className="lg:col-span-7 relative min-h-[400px] lg:min-h-[600px]">
          <Image
            src="https://images.pexels.com/photos/6627533/pexels-photo-6627533.jpeg"
            alt="Auburn Dental Care clinic interior with modern equipment"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center lg:pl-16">
          <p className="text-xs uppercase tracking-[0.2em] text-text/40 mb-4">
            About Us
          </p>
          <h2 className="font-sans text-3xl lg:text-4xl font-semibold tracking-tight text-text mb-6">
            Transformative
            <br />
            Treatments
          </h2>
          <p className="text-text/60 leading-relaxed mb-8">
            Auburn Dental Care combines three decades of experience with
            state-of-the-art equipment, honest service, and practical treatment
            planning for patients across Auburn.
          </p>
          <ul className="space-y-3 text-sm text-text/60">
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold mt-0.5">&mdash;</span>
              <span>Modern equipment for simple and complex procedures</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold mt-0.5">&mdash;</span>
              <span>
                Professional staff focused on thorough, compassionate care
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold mt-0.5">&mdash;</span>
              <span>Emergency services for toothaches and urgent concerns</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-bold mt-0.5">&mdash;</span>
              <span>Fair pricing and flexible payment plan positioning</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
