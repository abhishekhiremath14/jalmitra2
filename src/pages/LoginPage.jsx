
import { useState } from 'react';
import { Droplets, Lock, ShieldCheck, User } from 'lucide-react';

export function LoginPage({ defaultMemberId, onLoginSuccess }) {
  const [memberId, setMemberId] = useState(defaultMemberId);
  const [passcode, setPasscode] = useState('••••••••');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!memberId.trim() || !passcode.trim()) {
      setError('Please enter both Member ID and Passcode.');
      return;
    }

    setError('');
    onLoginSuccess();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F9] lg:flex-row">
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-[#15365C] text-white lg:min-h-screen">
        <img
          src="/src/assets/images/village_water_infrastructure_1797486751094.jpg"
          alt="Village solar-powered overhead drinking water tank and public tap station"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#15365C] via-[#15365C]/80 to-[#15365C]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 p-8 sm:p-12">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#2874C8] text-white shadow-sm">
              <Droplets className="h-6 w-6" aria-hidden="true" />
            </div>

            <div>
              <p className="font-display text-lg font-semibold leading-tight">
                Smart Water Quality Monitoring System
              </p>
              <p className="text-xs text-blue-100/85">
                Gram Panchayat Jal Jeevan Portal
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-xl p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#7AD9AA]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Public Drinking Water Safety Initiative</span>
          </div>

          <h1
            className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Smart Monitoring, Safe Drinking Water, Healthy Villages.
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-blue-100/90">
            Real-time IoT water quality tracking across village taps,
            overhead tanks, borewells, and community ponds to protect
            rural public health.
          </p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md rounded-[12px] border border-slate-200 bg-white p-8 shadow-md">
          <h2 className="font-display text-xl font-bold text-[#15365C]">
            Panchayat Member Sign In
          </h2>

          <p className="mt-1 text-sm text-slate-600">
            Sign in with your Gram Panchayat Member ID to access village
            water quality data.
          </p>

          {error && (
            <div className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-member-id"
                className="block text-xs font-semibold text-slate-700"
              >
                Member ID
              </label>

              <div className="relative mt-1.5">
                <User
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />

                <input
                  id="login-member-id"
                  type="text"
                  value={memberId}
                  onChange={(event) => setMemberId(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 font-mono text-sm text-slate-900 focus:border-[#2874C8] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-passcode"
                className="block text-xs font-semibold text-slate-700"
              >
                Portal Passcode
              </label>

              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />

                <input
                  id="login-passcode"
                  type="password"
                  value={passcode}
                  onChange={(event) => setPasscode(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-[#2874C8] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-[#15365C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F2845] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874C8]"
            >
              Sign In to Water Portal
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            Authorized Gram Panchayat & Jal Samiti Members Only
          </p>
        </div>
      </div>
    </div>
  );
}
