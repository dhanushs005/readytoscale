import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function LoginPage() {
  const { signInDemo, navigate } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = email.split('@')[0] || 'Demo Shopper';
    signInDemo(displayName.charAt(0).toUpperCase() + displayName.slice(1), email.trim());
    navigate('/account');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:py-24">
      <div className="border border-neutral-200 bg-white p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Member Access
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#111111]">Sign In</h1>
        <p className="mt-1.5 text-sm text-neutral-600">
          Access saved items, express checkout, and live order tracking.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-neutral-700">
              Email Address
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#111111] outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-semibold text-neutral-700">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                name="password"
                type={showPwd ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full border border-neutral-300 px-3.5 py-2.5 pr-10 text-sm text-[#111111] outline-none focus:border-[#111111]"
              />
              <button
                type="button"
                aria-label={showPwd ? 'Hide password' : 'Show password'}
                onClick={() => setShowPwd((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-[#111111] cursor-pointer"
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#111111] py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            signInDemo('Aarav Menon', 'demo@readytoscale.in');
            navigate('/account');
          }}
          className="mt-3 w-full border border-neutral-300 py-2.5 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
        >
          Instant Demo Sign In
        </button>

        <p className="mt-6 text-center text-xs text-neutral-600">
          New to Ready To Scale?{' '}
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="font-semibold text-[#111111] underline underline-offset-4 cursor-pointer"
          >
            Create an Account
          </button>
        </p>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { signInDemo, navigate } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInDemo(name.trim() || 'Shopper', email.trim());
    navigate('/account');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:py-24">
      <div className="border border-neutral-200 bg-white p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Join Us
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#111111]">Create Account</h1>
        <p className="mt-1.5 text-sm text-neutral-600">
          Save favorites, reorder faster, and track deliveries in real time.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label htmlFor="reg-name" className="block text-xs font-semibold text-neutral-700">
              Full Name
            </label>
            <input
              id="reg-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Menon"
              className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-xs font-semibold text-neutral-700">
              Email Address
            </label>
            <input
              id="reg-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label htmlFor="reg-password" className="block text-xs font-semibold text-neutral-700">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="reg-password"
                name="password"
                type={showPwd ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full border border-neutral-300 px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-[#111111]"
              />
              <button
                type="button"
                aria-label={showPwd ? 'Hide password' : 'Show password'}
                onClick={() => setShowPwd((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-[#111111] cursor-pointer"
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#111111] py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-neutral-600">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="font-semibold text-[#111111] underline underline-offset-4 cursor-pointer"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}
export default LoginPage;
