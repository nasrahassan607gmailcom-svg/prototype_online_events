import { ChevronDown, X } from 'lucide-react';

interface FaqModalProps {
  open: boolean;
  onClose: () => void;
  onOpenChat: () => void;
}

const FAQS = [
  {
    q: 'How do I book an event?',
    a: 'Choose any event from the calendar, click "Book your spot", and submit your details. If you are signed in, your reservation appears immediately in Your Umoja Space.',
    defaultOpen: true,
  },
  {
    q: 'How do I pay for an event?',
    a: 'Select M-Pesa, Bank transfer, or Pay at venue in the booking form and paste your transaction reference if you have already paid. This prototype records the reference locally without processing real charges.',
    defaultOpen: false,
  },
  {
    q: 'When is my booking confirmed?',
    a: 'Bookings remain Pending verification until an administrator confirms your payment in the Admin Workspace. Once verified, your booking status updates automatically.',
    defaultOpen: false,
  },
  {
    q: 'Can I book without paying immediately?',
    a: 'Yes. Leave the payment reference blank when submitting your reservation and add it later from Your Umoja Space once you complete payment.',
    defaultOpen: false,
  },
  {
    q: 'How do I test the administrator workflow?',
    a: 'Open Sign in, click "Fill demo admin" (or enter admin@umoja.demo / admin123), and scroll to the Admin Workspace to verify or decline bookings.',
    defaultOpen: false,
  },
];

export function FaqModal({ open, onClose, onOpenChat }: FaqModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="faqModalTitle"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white border border-[#141A17]/10 p-6 sm:p-8 relative shadow-lg max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close frequently asked questions"
          className="absolute right-4 top-4 w-9 h-9 rounded-lg flex items-center justify-center text-[#5A645F] hover:text-[#141A17] hover:bg-[#ECECE7] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-semibold tracking-wider uppercase text-[#0D6B4F]">
          A little help
        </p>
        <h2
          id="faqModalTitle"
          className="font-display font-extrabold text-2xl text-[#141A17] mt-1.5"
        >
          Frequently asked questions.
        </h2>

        <div className="mt-5 divide-y divide-[#141A17]/10 border-y border-[#141A17]/10">
          {FAQS.map((item) => (
            <details key={item.q} open={item.defaultOpen} className="group py-3.5">
              <summary className="flex items-center justify-between gap-4 font-display font-semibold text-sm text-[#141A17] cursor-pointer list-none">
                <span>{item.q}</span>
                <ChevronDown
                  className="w-4 h-4 text-[#5A645F] shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-sm text-[#4A544F] leading-relaxed mt-2.5 pr-4">{item.a}</p>
            </details>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenChat();
          }}
          className="mt-6 w-full h-11 rounded-lg bg-[#0D6B4F] text-white text-sm font-semibold hover:bg-[#0A563F] transition-colors cursor-pointer"
        >
          Still need help? Ask Umoja assistant
        </button>
      </div>
    </div>
  );
}
