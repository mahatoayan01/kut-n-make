import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { OWNER_DEMO_CREDENTIALS } from '../data/salonData';
import { useBooking } from '../context/BookingContext';

export const OwnerLoginPage: React.FC = () => {
  const { isOwnerAuthenticated, loginOwner } = useBooking();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  if (isOwnerAuthenticated) {
    return <Navigate to="/owner" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const ok = loginOwner(email, passcode);
    if (ok) {
      navigate('/owner');
    } else {
      setError('Invalid demo credentials. Use the demo owner email and passcode shown below.');
    }
  };

  const fillDemo = () => {
    setEmail(OWNER_DEMO_CREDENTIALS.email);
    setPasscode(OWNER_DEMO_CREDENTIALS.passcode);
    setError('');
  };

  return (
    <div className="bg-[#FAF6F0] min-h-[82vh] flex items-center justify-center py-14 px-4">
      <div className="w-full max-w-md rounded-3xl border border-[#1F1814]/12 bg-white p-7 sm:p-9 editorial-shadow space-y-6">
        <div className="space-y-2 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-[#1F1814] text-[#C9A45C] flex items-center justify-center">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#1F1814]">Owner Portal Login</h1>
          <p className="text-xs text-[#1F1814]/65">
            Manage online booking requests, appointment statuses, and demo payment logs.
          </p>
        </div>

        {/* Visible Demo Credential Box */}
        <div className="rounded-2xl border border-[#B68D40]/40 bg-[#F2EBE0] p-4 text-xs space-y-1.5">
          <div className="font-semibold text-[#1F1814] uppercase tracking-wider text-[10px]">
            Demo Owner Credentials
          </div>
          <div>
            Email: <code className="font-mono font-semibold">{OWNER_DEMO_CREDENTIALS.email}</code>
          </div>
          <div>
            Passcode:{' '}
            <code className="font-mono font-semibold">{OWNER_DEMO_CREDENTIALS.passcode}</code>
          </div>
          <button
            type="button"
            onClick={fillDemo}
            className="mt-1 inline-block text-[11px] font-semibold text-[#4D6B5B] underline cursor-pointer"
          >
            Auto-fill demo credentials
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
              Owner Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={OWNER_DEMO_CREDENTIALS.email}
              className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
              Passcode
            </label>
            <input
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter demo passcode"
              className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-xl bg-[#B26B4D]/15 border border-[#B26B4D]/40 px-3.5 py-2.5 text-xs text-[#9c4c2f]">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1F1814] py-3 text-sm font-semibold text-[#FAF6F0] hover:bg-[#342821] transition-colors cursor-pointer"
          >
            <Lock className="h-4 w-4 text-[#C9A45C]" />
            <span>Sign In to Owner Desk</span>
          </button>
        </form>
      </div>
    </div>
  );
};
