export default function EditorialIntro() {
  return (
    <section className="py-24 lg:py-36 bg-primary">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.2em] text-text/40 mb-4">
            Our Philosophy
          </p>
          <h2 className="font-sans text-3xl lg:text-4xl font-semibold tracking-tight text-text">
            Comfort-First
            <br />
            Dentistry
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-text/55">
            Clinical precision matters, but so does how patients feel from the
            first call to the final check-up.
          </p>
        </div>

        <div className="lg:col-span-8 border-l-4 border-accent pl-6 lg:pl-10 xl:pl-14">
          <blockquote>
            <p className="font-sans text-2xl sm:text-3xl lg:text-4xl leading-[1.2] tracking-tight text-text/85">
              We believe dental care should feel calm, clear, and reassuring.
              Our team combines modern treatment with an unhurried, human
              approach, so every patient feels looked after from start to
              finish.
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
