export type EventCategory = 'Community' | 'Music' | 'Learning' | 'Wellness';

export interface UmojaEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time: string;
  venue: string;
  neighborhood: string;
  priceKes: number;
  spotsTotal: number;
  spotsTaken: number;
  host: string;
  summary: string;
  image: string | null;
  imageAlt: string;
}

export type UserRole = 'user' | 'admin';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export type PaymentMethod = 'M-Pesa' | 'Bank transfer' | 'Pay at venue';
export type PaymentStatus = 'Submitted' | 'Awaiting payment' | 'Confirmed';
export type BookingStatus = 'Pending verification' | 'Verified' | 'Declined';

export interface Booking {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
  amountKes: number;
  participantName: string;
  participantEmail: string;
  paymentMethod: PaymentMethod;
  paymentRef: string;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  createdAt: string;
}
