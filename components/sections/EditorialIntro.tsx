export default function EditorialIntro() {
  return (
    <section className="py-24 lg:py-36">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-start-2 lg:col-span-8 xl:col-start-3 xl:col-span-6">
          <p className="text-xs uppercase tracking-[0.2em] text-text/40 mb-8">
            Our Philosophy
          </p>
          <blockquote className="border-l-4 border-accent pl-6 lg:pl-10">
            <p className="text-xl lg:text-2xl leading-relaxed text-text/80 font-sans font-light">
              We believe dental care should be an experience of comfort, not
              anxiety. Our practice blends clinical excellence with a warm,
              unhurried approach&nbsp;&mdash; because your wellbeing extends
              beyond your teeth.
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
