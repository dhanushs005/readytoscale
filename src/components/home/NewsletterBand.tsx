import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export function NewsletterBand() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Subscribed!', {
      description: `Use code SCALE10 for 10% off — sent to ${email.trim()}.`,
    });
    setEmail('');
  };

  return (
    <section className="border-t border-neutral-200 bg-[#f3f2ee]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-10">
        <div className="max-w-lg">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-600">
            Stay in the loop
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111111]">
            Get 10% off your first order.
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            New product drops, refill reminders, and Ready To Scale platform updates — zero spam.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 border border-neutral-300 bg-white px-4 py-3 text-sm text-[#111111] placeholder-neutral-400 outline-none focus:border-[#111111]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer shrink-0"
          >
            Subscribe
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
