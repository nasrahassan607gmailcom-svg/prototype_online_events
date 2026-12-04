import { X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';

interface AuthModalProps {
  open: boolean;
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onLogin: (email: string, password: string) => string | null;
  onSignup: (name: string, email: string, password: string) => string | null;
}

export function AuthModal({ open, initialMode, onClose, onLogin, onSignup }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setError(null);
  }, [initialMode, open]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'signup') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      const err = onSignup(name.trim(), email.trim(), password);
      if (err) {
        setError(err);
        return;
      }
    } else {
      const err = onLogin(email.trim(), password);
      if (err) {
        setError(err);
        return;
      }
    }

    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  const fillDemoAdmin = () => {
    setMode('login');
    setEmail('admin@umoja.demo');
    setPassword('admin123');
    setError(null);
  };

  const fillDemoParticipant = () => {
    setMode('login');
    setEmail('amina@umoja.demo');
    setPassword('umoja123');
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="authModalTitle"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#141A17]/10 p-6 sm:p-8 relative shadow-lg">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute right-4 top-4 w-9 h-9 rounded-lg flex items-center justify-center text-[#5A645F] hover:text-[#141A17] hover:bg-[#ECECE7] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-semibold tracking-wider uppercase text-[#0D6B4F]">
          Welcome to Umoja
        </p>
        <h2
          id="authModalTitle"
          className="font-display font-extrabold text-2xl text-[#141A17] mt-1.5"
        >
          {mode === 'signup' ? 'Create your account' : 'Log in to your account'}
        </h2>
        <p className="text-sm text-[#4A544F] mt-1">
          {mode === 'signup'
            ? 'New registrations create participant accounts.'
            : 'Access your bookings or the organiser verification workspace.'}
        </p>

        {/* Mode toggle tabs */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#ECECE7] mt-5">
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
            }}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'bg-white text-[#141A17] shadow-xs'
                : 'text-[#4A544F] hover:text-[#141A17]'
            }`}
          >
            Create account
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-[#141A17] shadow-xs'
                : 'text-[#4A544F] hover:text-[#141A17]'
            }`}
          >
            Log in
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'signup' && (
            <label className="block text-xs font-semibold text-[#141A17]">
              Full name
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Amina Wanjiku"
                className="mt-1.5 w-full h-11 px-3.5 rounded-lg border border-[#141A17]/15 text-sm font-normal text-[#141A17] placeholder:text-[#848E89]"
              />
            </label>
          )}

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
            Password
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="mt-1.5 w-full h-11 px-3.5 rounded-lg border border-[#141A17]/15 text-sm font-normal text-[#141A17] placeholder:text-[#848E89]"
            />
          </label>

          {error && (
            <p className="text-xs font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#B91C1C]/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full h-11 rounded-lg bg-[#0D6B4F] text-white text-sm font-semibold hover:bg-[#0A563F] transition-colors cursor-pointer"
          >
            {mode === 'signup' ? 'Create participant account' : 'Log in'}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-[#141A17]/10 text-xs text-[#4A544F] space-y-2">
          <p>
            Demo admin: <strong className="font-mono text-[#141A17]">admin@umoja.demo</strong> /{' '}
            <strong className="font-mono text-[#141A17]">admin123</strong>
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={fillDemoAdmin}
              className="px-2.5 py-1 rounded-md border border-[#141A17]/15 text-xs font-medium text-[#141A17] hover:bg-[#ECECE7] cursor-pointer"
            >
              Fill demo admin
            </button>
            <button
              type="button"
              onClick={fillDemoParticipant}
              className="px-2.5 py-1 rounded-md border border-[#141A17]/15 text-xs font-medium text-[#141A17] hover:bg-[#ECECE7] cursor-pointer"
            >
              Fill demo participant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
