import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { useBooking } from '../context/BookingContext';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartServices, isOwnerAuthenticated } = useBooking();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const ownerLink = isOwnerAuthenticated ? '/owner' : '/owner/login';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1F1814]">
      {/* Top Hospitality Strip */}
      <div className="bg-[#1F1814] text-[#FAF6F0]/85 text-xs border-b border-[#B68D40]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C9A45C]" />
              <span className="hidden sm:inline">Yusuf Chambers, Opp. Gloria Church,</span> Byculla East, Mumbai
            </span>
            <span className="hidden md:inline text-[#FAF6F0]/40">|</span>
            <span className="hidden md:inline text-[#C9A45C]">
              Tue – Sun: 10:30 AM – 7:30 PM · Mon Closed
            </span>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <a
              href={SALON_INFO.contact.phoneHref}
              className="inline-flex items-center gap-1 hover:text-[#C9A45C] transition-colors"
            >
              <Phone className="h-3 w-3 text-[#C9A45C]" />
              {SALON_INFO.contact.phoneDisplay}
            </a>
            <Link
              to={ownerLink}
              className="inline-flex items-center gap-1 text-[#FAF6F0]/75 hover:text-[#C9A45C] transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#C9A45C]" />
              <span>{isOwnerAuthenticated ? 'Owner Desk' : 'Owner Login'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-[#FAF6F0]/92 backdrop-blur-md border-b border-[#1F1814]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Kut n Make Salon Home">
            <BrandMark variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#1F1814] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#B68D40]'
                      : 'text-[#1F1814]/70 hover:text-[#1F1814]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/book"
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#1F1814] px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-[#FAF6F0] hover:bg-[#342821] transition-all border border-[#B68D40]/40 shadow-sm whitespace-nowrap"
            >
              <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#C9A45C]" />
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Appointment</span>
              {cartServices.length > 0 && (
                <span className="ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#B68D40] px-1.5 text-[11px] font-semibold text-[#1F1814]">
                  {cartServices.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1F1814]/15 bg-[#F2EBE0] text-[#1F1814]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#1F1814]/10 bg-[#FAF6F0] px-4 py-5 space-y-3">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-2.5 text-base font-medium ${
                    isActive ? 'bg-[#1F1814] text-[#FAF6F0]' : 'text-[#1F1814] hover:bg-[#F2EBE0]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to={ownerLink}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-2.5 text-base font-medium ${
                  isActive ? 'bg-[#1F1814] text-[#FAF6F0]' : 'text-[#1F1814]/80 hover:bg-[#F2EBE0]'
                }`
              }
            >
              {isOwnerAuthenticated ? 'Owner Dashboard' : 'Owner Login'}
            </NavLink>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      {/* Footer */}
      <footer className="bg-[#1F1814] text-[#FAF6F0] border-t border-[#B68D40]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <BrandMark variant="light" />
            <p className="text-sm text-[#FAF6F0]/75 leading-relaxed max-w-md pt-2">
              {SALON_INFO.fullTitle} in Byculla East, Mumbai. Known for thoughtful shade
              consultations, layered cuts, bridal hair &amp; makeup artistry, creative nails, and
              attentive care.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-full border border-[#C9A45C]/35 bg-[#342821] px-3 py-1 text-xs text-[#C9A45C]">
                {SALON_INFO.rating} ★ ({SALON_INFO.reviewCount} Google Reviews)
              </span>
              <span className="rounded-full border border-[#4D6B5B]/50 bg-[#4D6B5B]/20 px-3 py-1 text-xs text-[#FAF6F0]/85">
                Unisex Salon &amp; Academy
              </span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#C9A45C]">Explore</h3>
            <ul className="space-y-2 text-sm text-[#FAF6F0]/75">
              <li>
                <Link to="/services" className="hover:text-[#FAF6F0] transition-colors">
                  Services &amp; Menu
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#FAF6F0] transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/location" className="hover:text-[#FAF6F0] transition-colors">
                  Location &amp; Hours
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF6F0] transition-colors">
                  Contact &amp; Inquiries
                </Link>
              </li>
              <li>
                <Link to={ownerLink} className="hover:text-[#FAF6F0] transition-colors">
                  Owner Portal (Demo)
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#FAF6F0]/75">
            <h3 className="font-serif text-lg font-semibold text-[#C9A45C]">Visit Byculla East</h3>
            <p className="leading-relaxed">
              {SALON_INFO.address.line1}
              <br />
              {SALON_INFO.address.line2}
              <br />
              {SALON_INFO.address.area}
            </p>
            <p className="text-xs text-[#FAF6F0]/60">
              Tue – Sun: 10:30 AM – 7:30 PM · Monday: Closed
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SALON_INFO.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#4D6B5B] px-4 py-2 text-xs font-medium text-[#FAF6F0] hover:bg-[#5b7e6b] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Booking
              </a>
              <a
                href={SALON_INFO.contact.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/40 px-4 py-2 text-xs font-medium text-[#C9A45C] hover:bg-[#342821] transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                Call {SALON_INFO.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#FAF6F0]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FAF6F0]/55">
            <span>© {new Date().getFullYear()} Kut n Make Salon · Byculla East, Mumbai.</span>
            <span>Demo website · Editable content in src/data/salonData.ts</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp & Call Quick Buttons (Desktop & Tablet) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        <a
          href={SALON_INFO.contact.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Kut n Make Salon"
          className="group inline-flex items-center gap-2 rounded-full bg-[#4D6B5B] px-4 py-3 text-xs font-semibold text-[#FAF6F0] shadow-lg hover:bg-[#3f5a4c] transition-all"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href={SALON_INFO.contact.phoneHref}
          aria-label="Call Kut n Make Salon"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F1814] border border-[#C9A45C]/45 px-4 py-3 text-xs font-semibold text-[#C9A45C] shadow-lg hover:bg-[#342821] transition-all"
        >
          <Phone className="h-4 w-4" />
          <span>Call Salon</span>
        </a>
      </div>

      {/* Sticky Mobile Book Now Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1F1814]/95 backdrop-blur-md border-t border-[#B68D40]/35 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <a
            href={SALON_INFO.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#4D6B5B] text-[#FAF6F0]"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={SALON_INFO.contact.phoneHref}
            aria-label="Call Salon"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/45 text-[#C9A45C]"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
        <Link
          to="/book"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A45C] px-5 py-2.5 text-sm font-semibold text-[#1F1814]"
        >
          <Calendar className="h-4 w-4" />
          <span>
            Book Now{cartServices.length > 0 ? ` (${cartServices.length})` : ''}
          </span>
        </Link>
      </div>
    </div>
  );
};
