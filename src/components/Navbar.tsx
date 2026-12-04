import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { UserAccount } from '../types';

interface NavbarProps {
  currentUser: UserAccount | null;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onLogout: () => void;
  onOpenFaq: () => void;
}

export function Navbar({ currentUser, onOpenAuth, onLogout, onOpenFaq }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F4]/95 backdrop-blur-sm border-b border-[#141A17]/10">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#"
          className="font-display font-extrabold text-lg tracking-tight text-[#141A17] whitespace-nowrap shrink-0"
        >
          Umoja Events
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A544F]"
        >
          <a
            href="#discover"
            className="hover:text-[#141A17] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Discover
          </a>
          <a
            href="#how"
            className="hover:text-[#141A17] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            How it works
          </a>
          <a
            href="#account"
            className="hover:text-[#141A17] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            My bookings
          </a>
          {currentUser?.role === 'admin' && (
            <a
              href="#adminPanel"
              className="text-[#0D6B4F] font-semibold hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Admin panel
            </a>
          )}
          <button
            type="button"
            onClick={onOpenFaq}
            className="hover:text-[#141A17] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            FAQ &amp; Help
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          {currentUser ? (
            <button
              type="button"
              onClick={onLogout}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-[#141A17]/15 bg-white text-[#141A17] hover:bg-[#ECECE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Log out ({currentUser.name.split(' ')[0]})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D6B4F] text-white hover:bg-[#0A563F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign in
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#141A17]/15 bg-white text-[#141A17] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#141A17]/10 bg-white px-6 py-4 space-y-3">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#141A17]">
            <a
              href="#discover"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 hover:text-[#0D6B4F]"
            >
              Discover
            </a>
            <a
              href="#how"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 hover:text-[#0D6B4F]"
            >
              How it works
            </a>
            <a
              href="#account"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 hover:text-[#0D6B4F]"
            >
              My bookings
            </a>
            {currentUser?.role === 'admin' && (
              <a
                href="#adminPanel"
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[#0D6B4F] font-semibold"
              >
                Admin panel
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenFaq();
              }}
              className="py-1.5 text-left hover:text-[#0D6B4F] cursor-pointer"
            >
              FAQ &amp; Help
            </button>
          </div>
          <div className="pt-2 border-t border-[#141A17]/10">
            {currentUser ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onLogout();
                }}
                className="w-full py-2.5 px-4 text-sm font-medium rounded-lg border border-[#141A17]/15 text-[#141A17] hover:bg-[#ECECE7] cursor-pointer"
              >
                Log out ({currentUser.name.split(' ')[0]})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('signup');
                }}
                className="w-full py-2.5 px-4 text-sm font-semibold rounded-lg bg-[#0D6B4F] text-white hover:bg-[#0A563F] cursor-pointer"
              >
                Log in or create account
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
