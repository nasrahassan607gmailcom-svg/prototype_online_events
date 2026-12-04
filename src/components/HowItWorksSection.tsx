import { ArrowRight } from 'lucide-react';

interface HowItWorksSectionProps {
  onOpenFaq: () => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Discover gatherings near you',
    description:
      'Browse events by interest, date, or neighbourhood to find experiences that fit your week.',
  },
  {
    number: '02',
    title: 'Book your spot in seconds',
    description:
      'Submit your participant details, choose M-Pesa, bank transfer, or venue payment, and include your reference if paid.',
  },
  {
    number: '03',
    title: 'Get verified and show up',
    description:
      'Organisers confirm submitted payments in the admin console, and your reservation status updates live in your account.',
  },
];

export function HowItWorksSection({ onOpenFaq }: HowItWorksSectionProps) {
  return (
    <section id="how" className="border-y border-[#141A17]/10 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0D6B4F]">
              Simple by design
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#141A17] mt-2 text-balance">
              Good things happen in three steps.
            </h2>
            <p className="text-base text-[#4A544F] leading-relaxed mt-3 max-w-[42ch]">
              We’ve made joining an event as straightforward as showing up—with clear payment
              tracking from reservation to confirmation.
            </p>
            <button
              type="button"
              onClick={onOpenFaq}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D6B4F] text-white text-sm font-semibold hover:bg-[#0A563F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Got questions? Read FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#141A17]/10 border-y border-[#141A17]/10">
            {STEPS.map((step) => (
              <article
                key={step.number}
                className="py-6 first:pt-5 last:pb-5 flex items-start gap-6"
              >
                <span className="font-mono text-sm font-medium text-[#0D6B4F] tabular-nums pt-1 shrink-0">
                  {step.number}.
                </span>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#141A17]">{step.title}</h3>
                  <p className="text-sm text-[#4A544F] leading-relaxed mt-1.5 max-w-[54ch]">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
