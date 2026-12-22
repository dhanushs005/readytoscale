import { Mail } from 'lucide-react';
import { CONTACT_INFO, SITE_LINKS } from '../../data/siteData';
import { useStore } from '../../context/StoreContext';
import { LogoMark } from '../brand/LogoMark';
import { InstagramIcon, XSocialIcon, YouTubeIcon } from '../brand/SocialIcons';

export function SiteFooter() {
  const { navigate } = useStore();

  return (
    <footer className="bg-[#111111] text-neutral-300">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <LogoMark className="h-8 w-8" tone="light" />
              <span className="font-display text-lg font-bold text-white">Ready To Scale</span>
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
              Thoughtfully curated everyday goods — and the complete eCommerce operating system
              powering ambitious retail brands.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition hover:border-white hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_LINKS.x}
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition hover:border-white hover:text-white"
              >
                <XSocialIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_LINKS.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition hover:border-white hover:text-white"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_LINKS.email}
                aria-label="Email Ready To Scale"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition hover:border-white hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              {[
                { label: 'All Products', to: '/shop' },
                { label: 'New Arrivals', to: '/shop?filter=new' },
                { label: 'Best Sellers', to: '/shop?filter=bestsellers' },
                { label: 'Home Care', to: '/shop?category=Home%20Care' },
                { label: 'Footwear', to: '/shop?category=Footwear' },
                { label: 'Skincare', to: '/shop?category=Skincare' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigate(link.to)}
                    className="transition hover:text-white cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              {[
                { label: 'Track Orders', to: '/account' },
                { label: 'Shopping Bag', to: '/cart' },
                { label: 'Wishlist', to: '/wishlist' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact Support', to: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigate(link.to)}
                    className="transition hover:text-white cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/platform')}
                  className="transition hover:text-white cursor-pointer"
                >
                  Commerce OS Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/admin')}
                  className="transition hover:text-white cursor-pointer"
                >
                  Admin Console (Redesigned)
                </button>
              </li>
              <li>
                <a
                  href={SITE_LINKS.userPortalLive}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  Live User Portal
                </a>
              </li>
              <li>
                <a
                  href={SITE_LINKS.adminPanelLive}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  Live Admin Panel
                </a>
              </li>
              <li>
                <a
                  href={SITE_LINKS.gentrobyte}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  Gentrobyte AI Labs
                </a>
              </li>
            </ul>
          </div>

          {/* Office */}
          <div className="lg:col-span-2 space-y-2.5 text-xs leading-relaxed text-neutral-400">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Bengaluru HQ
            </h3>
            <p className="mt-4 text-neutral-300 font-medium">{CONTACT_INFO.company}</p>
            <p>{CONTACT_INFO.address}</p>
            <p className="font-mono text-neutral-300">{CONTACT_INFO.phoneDisplay}</p>
            <p className="font-mono text-neutral-500">GST: {CONTACT_INFO.gst}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>© 2026 Ready To Scale. All rights reserved.</p>
          <p>Engineered by Gentrobyte AI Labs · India</p>
        </div>
      </div>
    </footer>
  );
}
