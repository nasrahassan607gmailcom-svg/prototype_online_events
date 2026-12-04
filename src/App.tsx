import { useEffect, useState } from 'react';
import { AccountSection } from './components/AccountSection';
import { AdminPanel } from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';
import { BookingModal } from './components/BookingModal';
import { ChatAssistant } from './components/ChatAssistant';
import { DiscoverSection } from './components/DiscoverSection';
import { FaqModal } from './components/FaqModal';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { INITIAL_BOOKINGS, INITIAL_EVENTS, INITIAL_USERS } from './data/events';
import { Booking, BookingStatus, PaymentMethod, UmojaEvent, UserAccount } from './types';

const STORAGE_KEYS = {
  users: 'umoja_events_v1_users',
  session: 'umoja_events_v1_session',
  bookings: 'umoja_events_v1_bookings',
  events: 'umoja_events_v1_events',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [events, setEvents] = useState<UmojaEvent[]>(() =>
    readStorage<UmojaEvent[]>(STORAGE_KEYS.events, INITIAL_EVENTS)
  );
  const [users, setUsers] = useState<UserAccount[]>(() =>
    readStorage<UserAccount[]>(STORAGE_KEYS.users, INITIAL_USERS)
  );
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    readStorage<UserAccount | null>(STORAGE_KEYS.session, null)
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    readStorage<Booking[]>(STORAGE_KEYS.bookings, INITIAL_BOOKINGS)
  );

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [bookingEvent, setBookingEvent] = useState<UmojaEvent | null>(null);
  const [faqOpen, setFaqOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
      window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
      window.localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(currentUser));
      window.localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [events, users, currentUser, bookings]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleLogin = (email: string, password: string): string | null => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return 'Invalid email or password. Try admin@umoja.demo / admin123 or create a new account.';
    }
    setCurrentUser(found);
    setToast(`Welcome back, ${found.name}.`);
    return null;
  };

  const handleSignup = (name: string, email: string, password: string): string | null => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return 'An account with this email already exists. Please log in instead.';
    }
    const newUser: UserAccount = {
      id: `usr-${Date.now()}`,
      name,
      email,
      password,
      role: 'user',
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setToast(`Account created for ${newUser.name}.`);
    return null;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setToast('Signed out of your Umoja account.');
  };

  const handleCreateBooking = (payload: {
    event: UmojaEvent;
    participantName: string;
    participantEmail: string;
    paymentMethod: PaymentMethod;
    paymentRef: string;
  }) => {
    const newBooking: Booking = {
      id: `bkg-${Date.now()}`,
      eventId: payload.event.id,
      eventTitle: payload.event.title,
      eventDate: `${payload.event.date} · ${payload.event.time}`,
      eventVenue: payload.event.neighborhood,
      amountKes: payload.event.priceKes,
      participantName: payload.participantName,
      participantEmail: payload.participantEmail,
      paymentMethod: payload.paymentMethod,
      paymentRef: payload.paymentRef,
      paymentStatus: payload.paymentRef ? 'Submitted' : 'Awaiting payment',
      bookingStatus: 'Pending verification',
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    setEvents((prev) =>
      prev.map((evt) =>
        evt.id === payload.event.id
          ? { ...evt, spotsTaken: Math.min(evt.spotsTotal, evt.spotsTaken + 1) }
          : evt
      )
    );
    setToast(`Booking submitted for ${payload.event.title}. Pending verification.`);
  };

  const handleUpdatePaymentRef = (bookingId: string, paymentRef: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, paymentRef, paymentStatus: 'Submitted' } : b
      )
    );
    setToast('Payment reference saved for verification.');
  };

  const handleCancelBooking = (bookingId: string) => {
    const target = bookings.find((b) => b.id === bookingId);
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    if (target) {
      setEvents((prev) =>
        prev.map((evt) =>
          evt.id === target.eventId
            ? { ...evt, spotsTaken: Math.max(0, evt.spotsTaken - 1) }
            : evt
        )
      );
      setToast(`Cancelled reservation for ${target.eventTitle}.`);
    }
  };

  const handleAdminUpdateStatus = (bookingId: string, nextStatus: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        return {
          ...b,
          bookingStatus: nextStatus,
          paymentStatus:
            nextStatus === 'Verified'
              ? 'Confirmed'
              : b.paymentRef
                ? 'Submitted'
                : 'Awaiting payment',
        };
      })
    );
    setToast(`Booking updated to ${nextStatus}.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F4] text-[#141A17]">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-6 z-50 rounded-xl bg-[#141A17] text-white text-xs font-medium px-4 py-3 shadow-lg max-w-sm"
        >
          {toast}
        </div>
      )}

      <Navbar
        currentUser={currentUser}
        onOpenAuth={openAuth}
        onLogout={handleLogout}
        onOpenFaq={() => setFaqOpen(true)}
      />

      <main className="flex-1">
        <HeroSection eventCount={events.length} />

        <DiscoverSection events={events} onBookEvent={(evt) => setBookingEvent(evt)} />

        <HowItWorksSection onOpenFaq={() => setFaqOpen(true)} />

        <AccountSection
          currentUser={currentUser}
          bookings={bookings}
          onOpenAuth={openAuth}
          onUpdatePaymentRef={handleUpdatePaymentRef}
          onCancelBooking={handleCancelBooking}
        />

        {currentUser?.role === 'admin' && (
          <AdminPanel bookings={bookings} onUpdateStatus={handleAdminUpdateStatus} />
        )}
      </main>

      <footer className="border-t border-[#141A17]/10 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <a href="#" className="font-display font-extrabold text-base text-[#141A17]">
              Umoja Events
            </a>
            <p className="text-xs text-[#5A645F] mt-1">
              Together is better · Bringing people together, one gathering at a time.
            </p>
          </div>
          <div className="flex items-center gap-6 text-xs text-[#4A544F]">
            <button
              type="button"
              onClick={() => setFaqOpen(true)}
              className="hover:text-[#141A17] hover:underline underline-offset-4 cursor-pointer"
            >
              FAQs
            </button>
            <span>© 2026 Umoja Events</span>
          </div>
        </div>
      </footer>

      <AuthModal
        open={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />

      <BookingModal
        event={bookingEvent}
        currentUser={currentUser}
        onClose={() => setBookingEvent(null)}
        onSubmitBooking={handleCreateBooking}
      />

      <FaqModal
        open={faqOpen}
        onClose={() => setFaqOpen(false)}
        onOpenChat={() => setChatOpen(true)}
      />

      <ChatAssistant open={chatOpen} onToggle={setChatOpen} />
    </div>
  );
}
