import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/events';

interface HeroSectionProps {
  eventCount: number;
}

export function HeroSection({ eventCount }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="border-b border-[#141A17]/10">
      <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition and primary action */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-1">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#0D6B4F]">
                Nairobi community calendar · Together is better
              </p>

              <h1 className="font-display font-extrabold text-[clamp(2.35rem,4.1vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-[#141A17] text-balance">
                Make room for{' '}
                <span className="text-[#0D6B4F]">moments that matter.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#4A544F] leading-relaxed max-w-[46ch]">
                Find your people, discover curated gatherings across the city, and book your next
                experience with clear, verified reservations.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#discover"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0D6B4F] text-white text-sm font-semibold hover:bg-[#0A563F] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore events</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#how"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#141A17]/15 bg-white text-[#141A17] text-sm font-medium hover:bg-[#ECECE7] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>How it works</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-6 border-t border-[#141A17]/10">
              <div className="flex -space-x-2 shrink-0" aria-hidden="true">
                <span className="w-9 h-9 rounded-full bg-[#0D6B4F] text-white text-xs font-bold flex items-center justify-center ring-2 ring-[#F7F7F4]">
                  J
                </span>
                <span className="w-9 h-9 rounded-full bg-[#1F2937] text-white text-xs font-bold flex items-center justify-center ring-2 ring-[#F7F7F4]">
                  M
                </span>
                <span className="w-9 h-9 rounded-full bg-[#B45309] text-white text-xs font-bold flex items-center justify-center ring-2 ring-[#F7F7F4]">
                  A
                </span>
              </div>
              <p className="text-sm text-[#4A544F] leading-snug">
                <strong className="text-[#141A17] font-semibold">Community starts here.</strong>{' '}
                Join neighbours for supper clubs, live acoustics, design labs, and morning wellness.
              </p>
            </div>
          </div>

          {/* Right column: Full-height editorial photography */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#141A17]/10 bg-[#1B312A]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Community members gathered around a warm wooden courtyard table in Nairobi at golden hour"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white bg-gradient-to-br from-[#0F2922] to-[#1D4E3E]">
                  <Calendar className="w-10 h-10 mb-3 text-white/80" />
                  <p className="font-display font-bold text-xl">Umoja Courtyard Sessions</p>
                  <p className="text-sm text-white/75 mt-1">Weekly community gatherings in Nairobi</p>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-medium text-white/80">
                    Umoja Courtyard Gatherings · Kilimani, Westlands &amp; Karen
                  </p>
                  <p className="font-display font-bold text-xl sm:text-2xl leading-tight mt-1">
                    Good people. Great experiences.
                  </p>
                </div>
                <a
                  href="#discover"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#141A17] text-xs font-semibold hover:bg-[#ECECE7] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>See calendar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column summary strip below hero */}
      <div className="bg-white border-t border-[#141A17]/10">
        <div className="max-w-[1200px] mx-auto px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-[#141A17]/10">
          <div className="lg:pr-6">
            <p className="font-display font-extrabold text-2xl text-[#141A17] tabular-nums">
              {String(eventCount).padStart(2, '0')}
            </p>
            <p className="text-xs text-[#5A645F] mt-0.5">Curated upcoming events</p>
          </div>
          <div className="lg:px-6">
            <p className="font-display font-extrabold text-2xl text-[#141A17] tabular-nums">04</p>
            <p className="text-xs text-[#5A645F] mt-0.5">Community, music, learning &amp; wellness</p>
          </div>
          <div className="lg:px-6">
            <p className="font-display font-extrabold text-2xl text-[#141A17] tabular-nums">
              3 steps
            </p>
            <p className="text-xs text-[#5A645F] mt-0.5">Browse, submit booking, get verified</p>
          </div>
          <div className="lg:pl-6">
            <p className="font-display font-extrabold text-2xl text-[#0D6B4F]">M-Pesa &amp; Bank</p>
            <p className="text-xs text-[#5A645F] mt-0.5">Direct payment reference verification</p>
          </div>
        </div>
      </div>
    </section>
  );
}
