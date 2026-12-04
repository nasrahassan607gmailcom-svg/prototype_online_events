import { X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { formatKes } from '../data/events';
import { PaymentMethod, UmojaEvent, UserAccount } from '../types';

interface BookingModalProps {
  event: UmojaEvent | null;
  currentUser: UserAccount | null;
  onClose: () => void;
  onSubmitBooking: (payload: {
    event: UmojaEvent;
    participantName: string;
    participantEmail: string;
    paymentMethod: PaymentMethod;
    paymentRef: string;
  }) => void;
}

export function BookingModal({
  event,
  currentUser,
  onClose,
  onSubmitBooking,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('M-Pesa');
  const [paymentRef, setPaymentRef] = useState('');

  useEffect(() => {
    if (event) {
      setName(currentUser?.name ?? '');
      setEmail(currentUser?.email ?? '');
      setPaymentMethod('M-Pesa');
      setPaymentRef('');
    }
  }, [event, currentUser]);

  if (!event) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSubmitBooking({
      event,
      participantName: name.trim(),
      participantEmail: email.trim(),
      paymentMethod,
      paymentRef: paymentRef.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookingModalTitle"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#141A17]/10 p-6 sm:p-8 relative shadow-lg max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute right-4 top-4 w-9 h-9 rounded-lg flex items-center justify-center text-[#5A645F] hover:text-[#141A17] hover:bg-[#ECECE7] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-semibold tracking-wider uppercase text-[#0D6B4F]">
          Save your spot
        </p>
        <h2
          id="bookingModalTitle"
          className="font-display font-extrabold text-2xl text-[#141A17] mt-1.5"
        >
          Book this experience.
        </h2>

        {/* Event summary */}
        <div className="mt-4 p-4 rounded-xl bg-[#F7F7F4] border border-[#141A17]/10">
          <p className="font-display font-bold text-base text-[#141A17]">{event.title}</p>
          <p className="text-xs text-[#4A544F] mt-1 tabular-nums">
            {event.date} · {event.time} · {event.neighborhood}
          </p>
          <p className="text-sm font-bold text-[#0D6B4F] mt-2 tabular-nums">
            {formatKes(event.priceKes)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <label className="block text-xs font-semibold text-[#141A17]">
            Full name
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="mt-1.5 w-full h-11 px-3.5 rounded-lg border border-[#141A17]/15 text-sm font-normal text-[#141A17] placeholder:text-[#848E89]"
            />
          </label>

          <label className="block text-xs font-semibold text-[#141A17]">
            Email address
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full h-11 px-3.5 rounded-lg border border-[#141A17]/15 text-sm font-normal text-[#141A17] placeholder:text-[#848E89]"
            />
          </label>

          <label className="block text-xs font-semibold text-[#141A17]">
            Payment method
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              className="mt-1.5 w-full h-11 px-3.5 rounded-lg border border-[#141A17]/15 text-sm font-normal text-[#141A17] bg-white"
            >
              <option value="M-Pesa">M-Pesa</option>
              <option value="Bank transfer">Bank transfer</option>
              <option value="Pay at venue">Pay at venue</option>
            </select>
          </label>

          <label className="block text-xs font-semibold text-[#141A17]">
            Payment reference (if already paid)
            <input
              type="text"
              value={paymentRef}
              onChange={(e) => setPaymentRef(e.target.value)}
              placeholder="e.g. QAB12XYZ — optional"
              className="mt-1.5 w-full h-11 px-3.5 rounded-lg border border-[#141A17]/15 text-sm font-mono font-normal text-[#141A17] placeholder:font-sans placeholder:text-[#848E89]"
            />
          </label>

          <p className="text-xs text-[#4A544F] leading-relaxed bg-[#F7F7F4] border border-[#141A17]/10 rounded-lg p-3">
            After submitting, your booking appears as{' '}
            <strong className="text-[#141A17]">Pending verification</strong>. An administrator
            confirms your payment reference before marking it verified.
          </p>

          <button
            type="submit"
            className="w-full h-11 rounded-lg bg-[#0D6B4F] text-white text-sm font-semibold hover:bg-[#0A563F] transition-colors cursor-pointer"
          >
            Submit booking
          </button>
        </form>
      </div>
    </div>
  );
}
