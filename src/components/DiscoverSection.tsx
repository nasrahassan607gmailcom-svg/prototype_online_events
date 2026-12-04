import { ArrowRight, Calendar, MapPin, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatKes } from '../data/events';
import { EventCategory, UmojaEvent } from '../types';

interface DiscoverSectionProps {
  events: UmojaEvent[];
  onBookEvent: (event: UmojaEvent) => void;
}

const CATEGORIES: Array<'All' | EventCategory> = [
  'All',
  'Community',
  'Music',
  'Learning',
  'Wellness',
];

function EventImage({ event }: { event: UmojaEvent }) {
  const [failed, setFailed] = useState(false);

  if (!event.image || failed) {
    return (
      <div className="aspect-[4/3] w-full bg-[#0F2922] text-white p-6 flex flex-col justify-between relative overflow-hidden">
        <div
          className="absolute -right-10 -top-10 w-40 h-40 rounded-full border border-white/10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -right-4 -top-4 w-24 h-24 rounded-full border border-white/15 pointer-events-none"
          aria-hidden="true"
        />
        <div className="flex items-center justify-between text-xs text-white/75">
          <span>{event.category}</span>
          <span className="tabular-nums">{event.date}</span>
        </div>
        <div>
          <p className="font-display font-extrabold text-2xl leading-tight tracking-tight text-balance">
            {event.title}
          </p>
          <p className="text-xs text-white/70 mt-2">
            Hosted by {event.host} · {event.neighborhood}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECECE7]">
      <img
        src={event.image}
        alt={event.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function DiscoverSection({ events, onBookEvent }: DiscoverSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((evt) => {
      const matchesCategory = selectedCategory === 'All' || evt.category === selectedCategory;
      const matchesQuery =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.venue.toLowerCase().includes(q) ||
        evt.neighborhood.toLowerCase().includes(q) ||
        evt.category.toLowerCase().includes(q) ||
        evt.summary.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [events, searchQuery, selectedCategory]);

  const isFiltered = selectedCategory !== 'All' || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section id="discover" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-semibold tracking-wider uppercase text-[#0D6B4F]">
            Find your next experience
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#141A17] mt-2 text-balance">
            What’s happening around you?
          </h2>
          <p className="text-base text-[#4A544F] mt-2 max-w-[54ch]">
            Something for every mood, every curious mind, and every kind of crew.
          </p>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#141A17]/15 bg-white text-sm font-medium text-[#141A17] hover:bg-[#ECECE7] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
        >
          <span>{isFiltered ? 'Reset filters' : 'View all events'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Search and segmented category bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[#5A645F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search events, places, or interests"
            placeholder="Search events, neighbourhoods, or interests..."
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#141A17]/15 bg-white text-sm text-[#141A17] placeholder:text-[#727C77] focus:border-[#0D6B4F]"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter events by category"
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#ECECE7] self-start lg:self-auto"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#141A17] shadow-xs'
                    : 'text-[#4A544F] hover:text-[#141A17]'
                }`}
              >
                {category === 'All' ? 'All events' : category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Event Grid */}
      {filteredEvents.length === 0 ? (
        <div className="rounded-2xl border border-[#141A17]/10 bg-white p-12 text-center">
          <Calendar className="w-8 h-8 text-[#5A645F] mx-auto mb-3" />
          <h3 className="font-display font-bold text-lg text-[#141A17]">
            No events match your current filter
          </h3>
          <p className="text-sm text-[#4A544F] mt-1 max-w-md mx-auto">
            Try clearing your search terms or switching back to all categories to view the full
            calendar.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 px-4 py-2 rounded-lg bg-[#0D6B4F] text-white text-sm font-semibold hover:bg-[#0A563F] transition-colors cursor-pointer"
          >
            Clear search &amp; filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredEvents.map((event) => {
            const spotsLeft = Math.max(0, event.spotsTotal - event.spotsTaken);
            return (
              <article
                key={event.id}
                className="group flex flex-col rounded-2xl border border-[#141A17]/10 bg-white overflow-hidden transition-colors hover:border-[#141A17]/25"
              >
                <EventImage event={event} />

                <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                  <div>
                    {/* Unboxed clean metadata */}
                    <p className="text-xs font-medium text-[#5A645F] tabular-nums">
                      <span className="text-[#0D6B4F] font-semibold">{event.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{event.date}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{event.time}</span>
                    </p>

                    <h3 className="font-display font-bold text-xl text-[#141A17] leading-snug mt-2">
                      {event.title}
                    </h3>

                    <p className="text-sm text-[#4A544F] leading-relaxed mt-2 line-clamp-2">
                      {event.summary}
                    </p>

                    <p className="flex items-center gap-1.5 text-xs text-[#5A645F] mt-3">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        {event.venue}, {event.neighborhood}
                      </span>
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#141A17]/10 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-bold text-base text-[#141A17] tabular-nums">
                        {formatKes(event.priceKes)}
                      </p>
                      <p className="text-xs text-[#5A645F] tabular-nums">
                        {spotsLeft} {spotsLeft === 1 ? 'spot' : 'spots'} left
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={spotsLeft === 0}
                      onClick={() => onBookEvent(event)}
                      className="px-4 py-2 rounded-lg bg-[#0D6B4F] text-white text-sm font-semibold hover:bg-[#0A563F] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {spotsLeft === 0 ? 'Sold out' : 'Book your spot'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
