import { Calendar, CheckCircle2, Clock, Trash2, XCircle } from 'lucide-react';
import { useState } from 'react';
import { formatKes } from '../data/events';
import { Booking, UserAccount } from '../types';

interface AccountSectionProps {
  currentUser: UserAccount | null;
  bookings: Booking[];
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onUpdatePaymentRef: (bookingId: string, paymentRef: string) => void;
  onCancelBooking: (bookingId: string) => void;
}

function StatusLabel({ status }: { status: Booking['bookingStatus'] }) {
  if (status === 'Verified') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Verified</span>
      </span>
    );
  }
  if (status === 'Declined') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C]">
        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Declined</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
      <span>Pending verification</span>
    </span>
  );
}

export function AccountSection({
  currentUser,
  bookings,
  onOpenAuth,
  onUpdatePaymentRef,
  onCancelBooking,
}: AccountSectionProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [refDraft, setRefDraft] = useState('');

  const userBookings = currentUser
    ? bookings.filter(
        (b) => b.participantEmail.toLowerCase() === currentUser.email.toLowerCase()
      )
    : [];

  const handleSaveRef = (bookingId: string) => {
    const trimmed = refDraft.trim();
    if (!trimmed) return;
    onUpdatePaymentRef(bookingId, trimmed);
    setEditingId(null);
    setRefDraft('');
  };

  return (
    <section id="account" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold tracking-wider uppercase text-[#0D6B4F]">
            Your Umoja space
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#141A17] mt-2 text-balance">
            Bookings, at a glance.
          </h2>
          <p className="text-base text-[#4A544F] mt-2">
            Sign in to view your event reservations, submit payment references, and track
            verification.
          </p>
        </div>

        {currentUser && (
          <div className="text-sm text-[#4A544F]">
            Signed in as <strong className="text-[#141A17]">{currentUser.name}</strong> ·{' '}
            <span className="text-[#5A645F]">{currentUser.email}</span>
          </div>
        )}
      </div>

      {!currentUser ? (
        <div className="rounded-2xl border border-[#141A17]/10 bg-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-lg">
            <h3 className="font-display font-bold text-xl text-[#141A17]">
              Your next experience is waiting.
            </h3>
            <p className="text-sm text-[#4A544F] leading-relaxed mt-2">
              Log in or create a participant account to view your reservations and payment status.
              To inspect the organiser workflow, sign in with the demo administrator account (
              <span className="font-mono text-xs text-[#141A17]">admin@umoja.demo</span> /{' '}
              <span className="font-mono text-xs text-[#141A17]">admin123</span>).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="px-5 py-2.5 rounded-lg bg-[#0D6B4F] text-white text-sm font-semibold hover:bg-[#0A563F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Log in to your account
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="px-5 py-2.5 rounded-lg border border-[#141A17]/15 bg-white text-[#141A17] text-sm font-medium hover:bg-[#ECECE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Create account
            </button>
          </div>
        </div>
      ) : userBookings.length === 0 ? (
        <div className="rounded-2xl border border-[#141A17]/10 bg-white p-10 text-center">
          <Calendar className="w-8 h-8 text-[#5A645F] mx-auto mb-3" />
          <h3 className="font-display font-bold text-lg text-[#141A17]">
            No bookings under {currentUser.email} yet
          </h3>
          <p className="text-sm text-[#4A544F] mt-1 max-w-md mx-auto">
            Browse the upcoming gatherings above and reserve your spot. Every booking appears here
            immediately.
          </p>
          <a
            href="#discover"
            className="mt-5 inline-flex items-center px-5 py-2.5 rounded-lg bg-[#0D6B4F] text-white text-sm font-semibold hover:bg-[#0A563F] transition-colors"
          >
            Explore upcoming events
          </a>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#141A17]/10 bg-white divide-y divide-[#141A17]/10 overflow-hidden">
          {userBookings.map((booking) => (
            <div
              key={booking.id}
              className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display font-bold text-lg text-[#141A17]">
                    {booking.eventTitle}
                  </h3>
                  <StatusLabel status={booking.bookingStatus} />
                </div>
                <p className="text-xs text-[#5A645F] tabular-nums">
                  {booking.eventDate} · {booking.eventVenue} ·{' '}
                  <span className="font-semibold text-[#141A17]">
                    {formatKes(booking.amountKes)}
                  </span>
                </p>
                <p className="text-xs text-[#4A544F]">
                  Payment: {booking.paymentMethod} · Reference:{' '}
                  <span className="font-mono text-[#141A17]">
                    {booking.paymentRef || 'Not submitted yet'}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {booking.bookingStatus === 'Pending verification' && (
                  <>
                    {editingId === booking.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={refDraft}
                          onChange={(e) => setRefDraft(e.target.value)}
                          placeholder="e.g. QAB12XYZ"
                          aria-label="Enter payment reference"
                          className="h-9 px-3 rounded-lg border border-[#141A17]/20 text-xs font-mono text-[#141A17] w-36"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveRef(booking.id)}
                          className="px-3 py-1.5 rounded-lg bg-[#0D6B4F] text-white text-xs font-semibold hover:bg-[#0A563F] cursor-pointer whitespace-nowrap"
                        >
                          Save ref
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null);
                            setRefDraft('');
                          }}
                          className="px-2.5 py-1.5 rounded-lg border border-[#141A17]/15 text-xs text-[#4A544F] hover:text-[#141A17] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(booking.id);
                          setRefDraft(booking.paymentRef);
                        }}
                        className="px-3.5 py-2 rounded-lg border border-[#141A17]/15 bg-white text-xs font-medium text-[#141A17] hover:bg-[#ECECE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {booking.paymentRef ? 'Update reference' : 'Add payment ref'}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onCancelBooking(booking.id)}
                      aria-label={`Cancel booking for ${booking.eventTitle}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#141A17]/15 text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Cancel</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
