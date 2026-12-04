import { Check, CheckCircle2, Clock, RotateCcw, Search, X, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatKes } from '../data/events';
import { Booking, BookingStatus } from '../types';

interface AdminPanelProps {
  bookings: Booking[];
  onUpdateStatus: (bookingId: string, nextStatus: BookingStatus) => void;
}

export function AdminPanel({ bookings, onUpdateStatus }: AdminPanelProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');

  const metrics = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.bookingStatus === 'Pending verification').length;
    const verified = bookings.filter((b) => b.bookingStatus === 'Verified');
    const revenue = verified.reduce((sum, b) => sum + b.amountKes, 0);
    return { total, pending, verifiedCount: verified.length, revenue };
  }, [bookings]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === 'All' || b.bookingStatus === statusFilter;
      const matchesQuery =
        !q ||
        b.participantName.toLowerCase().includes(q) ||
        b.participantEmail.toLowerCase().includes(q) ||
        b.eventTitle.toLowerCase().includes(q) ||
        b.paymentRef.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, search, statusFilter]);

  return (
    <section
      id="adminPanel"
      className="border-t border-[#141A17]/10 bg-white"
      aria-label="Admin booking control centre"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0D6B4F]">
              Admin workspace
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#141A17] mt-2">
              Booking control centre.
            </h2>
            <p className="text-base text-[#4A544F] mt-2">
              Review submitted payment references and verify participant reservations.
            </p>
          </div>
          <span className="text-xs font-mono font-medium text-[#0D6B4F] self-start md:self-auto">
            ADMIN ACCESS ACTIVE
          </span>
        </div>

        {/* Summary metrics row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#141A17]/10 rounded-xl bg-[#F7F7F4] divide-y lg:divide-y-0 lg:divide-x divide-[#141A17]/10 mb-8">
          <div className="p-5">
            <p className="text-xs text-[#5A645F]">Total bookings</p>
            <p className="font-display font-extrabold text-2xl text-[#141A17] tabular-nums mt-1">
              {metrics.total}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#5A645F]">Pending review</p>
            <p className="font-display font-extrabold text-2xl text-[#B45309] tabular-nums mt-1">
              {metrics.pending}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#5A645F]">Verified bookings</p>
            <p className="font-display font-extrabold text-2xl text-[#15803D] tabular-nums mt-1">
              {metrics.verifiedCount}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#5A645F]">Verified revenue</p>
            <p className="font-display font-extrabold text-2xl text-[#141A17] tabular-nums mt-1">
              {formatKes(metrics.revenue)}
            </p>
          </div>
        </div>

        {/* Search & status filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search
              className="w-4 h-4 text-[#5A645F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by participant name or ref..."
              aria-label="Search bookings by participant name, event, or payment reference"
              className="w-full h-10 pl-10 pr-4 rounded-lg border border-[#141A17]/15 bg-white text-sm text-[#141A17] placeholder:text-[#727C77]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter bookings by verification status"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#ECECE7] self-start md:self-auto"
          >
            {(['All', 'Pending verification', 'Verified', 'Declined'] as const).map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#141A17] shadow-xs'
                      : 'text-[#4A544F] hover:text-[#141A17]'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* High-density booking table */}
        <div className="overflow-x-auto border border-[#141A17]/10 rounded-xl">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-[#141A17]/10 bg-[#F7F7F4] text-xs font-semibold text-[#4A544F]">
                <th className="py-3.5 px-4">Participant</th>
                <th className="py-3.5 px-4">Event</th>
                <th className="py-3.5 px-4 text-right">Amount</th>
                <th className="py-3.5 px-4">Payment ref.</th>
                <th className="py-3.5 px-4">Method</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141A17]/10 text-sm">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 px-4 text-center text-sm text-[#5A645F]">
                    No bookings match the selected filter.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F7F7F4]/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#141A17]">{row.participantName}</p>
                      <p className="text-xs text-[#5A645F]">{row.participantEmail}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#141A17]">{row.eventTitle}</p>
                      <p className="text-xs text-[#5A645F] tabular-nums">{row.eventDate}</p>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs font-medium text-[#141A17] tabular-nums whitespace-nowrap">
                      {formatKes(row.amountKes)}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#141A17]">
                      {row.paymentRef || '—'}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#4A544F] whitespace-nowrap">
                      {row.paymentMethod}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {row.bookingStatus === 'Verified' && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Verified</span>
                        </span>
                      )}
                      {row.bookingStatus === 'Pending verification' && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Pending</span>
                        </span>
                      )}
                      {row.bookingStatus === 'Declined' && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C]">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Declined</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        {row.bookingStatus !== 'Verified' && (
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(row.id, 'Verified')}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0D6B4F] text-white text-xs font-semibold hover:bg-[#0A563F] transition-colors cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Verify</span>
                          </button>
                        )}
                        {row.bookingStatus !== 'Declined' && (
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(row.id, 'Declined')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#141A17]/15 text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Decline</span>
                          </button>
                        )}
                        {row.bookingStatus !== 'Pending verification' && (
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(row.id, 'Pending verification')}
                            aria-label={`Reset ${row.participantName}'s booking to pending`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#141A17]/15 text-xs font-medium text-[#4A544F] hover:bg-[#ECECE7] transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Reset</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
