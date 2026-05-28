const stats = [
  { value: "30+", label: "Years of Experience" },
  { value: "Award", label: "Winning Clinic" },
  { value: "Emergency", label: "Services Available" },
  { value: "Fair", label: "Pricing & Payment Plans" },
];

export default function TrustBar() {
  return (
    <section className="border-y border-secondary">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-secondary">
          {stats.map((stat) => (
            <div key={stat.label} className="py-12 lg:py-16 px-6 text-center">
              <p className="font-sans text-3xl lg:text-4xl font-semibold tracking-tight text-text mb-2">
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-[0.15em] text-text/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
