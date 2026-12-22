import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { ADMIN_DEMO_CREDS } from '../../data/siteData';
import { useStore } from '../../context/StoreContext';
import { LogoMark } from '../brand/LogoMark';

export function AdminLogin() {
  const { loginAdmin, navigate } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const ok = loginAdmin(email, password);
      setLoading(false);
      if (!ok) {
        setError('Invalid credentials. Use the demo admin login below to explore.');
      }
    }, 280);
  };

  const fillDemo = () => {
    setEmail(ADMIN_DEMO_CREDS.email);
    setPassword(ADMIN_DEMO_CREDS.password);
    setError('');
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#f5f5f7]">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-5 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 hover:text-[#111111] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Storefront
        </button>
        <div className="flex items-center gap-2">
          <LogoMark className="h-6 w-6" tone="dark" />
          <span className="font-display text-sm font-bold text-[#111111]">Ready To Scale</span>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 pb-12">
        <div className="w-full max-w-md border border-neutral-200 bg-white p-6 sm:p-9 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" tone="dark" />
            <div>
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Admin Console
              </p>
              <h1 className="font-display text-xl font-bold text-[#111111]">Ready To Scale</h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-neutral-600">
            Sign in with your merchant administrator account to manage catalog products, orders,
            customers, and storefront content.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 border border-[#b91c1c]/30 bg-[#b91c1c]/5 px-3.5 py-2.5 text-xs font-medium text-[#b91c1c]"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-neutral-700">
                Admin Email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@readytoscale.in"
                className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none transition focus:border-[#111111]"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-neutral-700">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  name="password"
                  type={showPwd ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 pr-11 text-sm text-[#111111] outline-none transition focus:border-[#111111]"
                />
                <button
                  type="button"
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPwd((s) => !s)}
                  className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-neutral-500 hover:text-[#111111] cursor-pointer"
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#111111] px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60 cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" />
              {loading ? 'Signing in…' : 'Sign In to Console'}
            </button>
          </form>

          <div className="mt-6 border-t border-neutral-200 pt-5">
            <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:justify-between bg-[#f5f5f7] border border-neutral-200 px-3.5 py-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  Demo Credentials
                </p>
                <p className="font-mono text-xs text-[#111111] mt-0.5">
                  <span className="break-all">{ADMIN_DEMO_CREDS.email}</span>{' '}
                  <span className="text-neutral-400">/</span>{' '}
                  <span className="whitespace-nowrap">{ADMIN_DEMO_CREDS.password}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={fillDemo}
                className="w-full sm:w-auto shrink-0 border border-[#111111] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer"
              >
                Auto-fill
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
