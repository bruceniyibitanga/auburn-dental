import { faqs } from "@/lib/business-data";

export default function FAQ() {
  return (
    <section className="py-24 lg:py-36 bg-primary">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.2em] text-text/40 mb-4">
            Patient Questions
          </p>
          <h2 className="font-sans text-3xl lg:text-4xl font-semibold tracking-tight text-text">
            Clear Answers
            <br />
            Before You Call
          </h2>
        </div>

        <div className="lg:col-span-8 border-t border-secondary">
          {faqs.map((faq) => (
            <div key={faq.question} className="border-b border-secondary py-8">
              <h3 className="font-sans text-xl font-medium text-text mb-3">
                {faq.question}
              </h3>
              <p className="text-text/60 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
