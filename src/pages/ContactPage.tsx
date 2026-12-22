import { useState } from 'react';
import { Building2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { toast } from 'sonner';
import { CONTACT_INFO, SITE_LINKS } from '../data/siteData';

export function ContactPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      toast.error('Please fill in all fields.');
      return;
    }
    toast.success('Inquiry sent!', {
      description: `Thanks ${name.trim()} — our team will reply to ${contact.trim()}.`,
    });
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
        Support &amp; Sales
      </p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
        Contact Ready To Scale
      </h1>
      <p className="mt-2 max-w-xl text-sm text-neutral-600">
        Questions about an order, custom design setup, or launching your own online store? Reach out
        directly.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <a
            href={SITE_LINKS.phone}
            className="flex items-start gap-3.5 border border-neutral-200 bg-[#f5f5f7] p-5 transition hover:border-[#111111]"
          >
            <Phone className="mt-0.5 h-5 w-5 text-[#111111] shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Call / WhatsApp
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#111111]">
                {CONTACT_INFO.phoneDisplay}
              </p>
            </div>
          </a>

          <a
            href={SITE_LINKS.email}
            className="flex items-start gap-3.5 border border-neutral-200 bg-[#f5f5f7] p-5 transition hover:border-[#111111]"
          >
            <Mail className="mt-0.5 h-5 w-5 text-[#111111] shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Email</p>
              <p className="mt-1 text-sm font-semibold text-[#111111]">
                {CONTACT_INFO.emailDisplay}
              </p>
            </div>
          </a>

          <div className="border border-neutral-200 bg-[#f5f5f7] p-5 space-y-3">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-5 w-5 text-[#111111] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#111111]">{CONTACT_INFO.company}</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>
            <p className="flex items-center gap-2 border-t border-neutral-200 pt-3 font-mono text-xs text-neutral-600">
              <Building2 className="h-3.5 w-3.5" />
              GST: {CONTACT_INFO.gst}
            </p>
          </div>

          <a
            href={SITE_LINKS.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center bg-[#047857] py-3.5 text-sm font-semibold text-white transition hover:bg-[#065f46]"
          >
            Chat on WhatsApp
          </a>
        </div>

        <form onSubmit={handleSubmit} className="border border-neutral-200 bg-white p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-xl font-bold text-[#111111]">Send a Message</h2>
          <div>
            <label htmlFor="ct-name" className="block text-xs font-semibold text-neutral-700">
              Name
            </label>
            <input
              id="ct-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="mt-1.5 w-full border border-neutral-300 px-3.5 py-3 text-sm outline-none focus:border-[#111111]"
            />
          </div>
          <div>
            <label htmlFor="ct-contact" className="block text-xs font-semibold text-neutral-700">
              Email or Phone
            </label>
            <input
              id="ct-contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+91 98XXX XXXXX or you@brand.com"
              className="mt-1.5 w-full border border-neutral-300 px-3.5 py-3 text-sm outline-none focus:border-[#111111]"
            />
          </div>
          <div>
            <label htmlFor="ct-message" className="block text-xs font-semibold text-neutral-700">
              Message
            </label>
            <textarea
              id="ct-message"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help you today?"
              className="mt-1.5 w-full resize-none border border-neutral-300 px-3.5 py-3 text-sm outline-none focus:border-[#111111]"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 bg-[#111111] py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
export default ContactPage;
