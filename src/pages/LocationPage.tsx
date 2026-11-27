import React from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  Phone,
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export const LocationPage: React.FC = () => {
  return (
    <div className="bg-[#FAF6F0] min-h-screen">
      {/* Page Header */}
      <section className="bg-[#1F1814] text-[#FAF6F0] py-14 sm:py-20 border-b border-[#B68D40]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            Find Us in Mumbai
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold">
            Byculla East <span className="italic font-normal text-[#C9A45C]">Location</span> &amp; Hours
          </h1>
          <p className="text-sm sm:text-base text-[#FAF6F0]/75 max-w-2xl">
            Ground-floor salon inside Yusuf Chambers, directly opposite Gloria Church on Dr.
            Ambedkar Road.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Address & Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#1F1814]/12 bg-white/85 p-6 sm:p-7 editorial-shadow space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#B68D40] mt-1 shrink-0" />
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1F1814]">
                    {SALON_INFO.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#1F1814]/75 leading-relaxed">
                    {SALON_INFO.address.line1}
                    <br />
                    {SALON_INFO.address.line2}
                    <br />
                    {SALON_INFO.address.area}
                  </p>
                  <p className="mt-2 text-xs text-[#4D6B5B] font-medium">
                    Plus Code: {SALON_INFO.address.plusCode}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SALON_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1F1814] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] hover:bg-[#342821]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C9A45C]" />
                </a>
                <a
                  href={SALON_INFO.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1F1814]/20 px-5 py-2.5 text-xs font-semibold text-[#1F1814] hover:border-[#B68D40]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B68D40]" />
                  <span>{SALON_INFO.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="rounded-2xl border border-[#1F1814]/12 bg-white/85 p-6 sm:p-7 editorial-shadow">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-[#B68D40]" />
                <h2 className="font-serif text-2xl font-semibold text-[#1F1814]">Opening Hours</h2>
              </div>
              <ul className="divide-y divide-[#1F1814]/10 text-sm">
                {SALON_INFO.hours.map((row) => (
                  <li key={row.day} className="py-2.5 flex items-center justify-between">
                    <span className="font-medium text-[#1F1814]">{row.day}</span>
                    <span
                      className={
                        row.isClosed
                          ? 'text-[#B26B4D] font-semibold'
                          : 'text-[#1F1814]/75 font-medium'
                      }
                    >
                      {row.hours}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                to="/book"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A45C] px-5 py-3 text-sm font-semibold text-[#1F1814] hover:bg-[#d8b46d] transition-colors"
              >
                <Calendar className="h-4 w-4" />
                Book an Appointment
              </Link>
            </div>
          </div>

          {/* Map & Storefront Exterior Photos */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-[#1F1814]/12 bg-[#F2EBE0] editorial-shadow h-[340px] sm:h-[400px]">
              <iframe
                title="Kut n Make Salon Byculla East Map"
                src={SALON_INFO.address.embedMapUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <figure className="overflow-hidden rounded-2xl border border-[#1F1814]/10 bg-white/85">
                <img
                  src="/images/kut-n-make-exterior-day.jpg"
                  alt="Daytime street view of Kut n Make Salon cream storefront with gold lettering and sage frames"
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover"
                />
                <figcaption className="p-3.5 text-xs font-medium text-[#1F1814]/80">
                  Daytime Storefront — Look for the cream &amp; gold facade opposite Gloria Church
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-[#1F1814]/10 bg-white/85">
                <img
                  src="/images/kut-n-make-exterior-night.jpg"
                  alt="Evening view of Kut n Make Salon illuminated signage in Byculla East"
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover"
                />
                <figcaption className="p-3.5 text-xs font-medium text-[#1F1814]/80">
                  Evening Storefront — Illuminated KUT &amp; MAKE SALON sign
                </figcaption>
              </figure>
            </div>

            {/* Amenities & Honest Accessibility Note */}
            <div className="rounded-2xl border border-[#1F1814]/12 bg-[#F2EBE0]/75 p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1814]">
                  <CreditCard className="h-4 w-4 text-[#B68D40]" />
                  Amenities &amp; Payments
                </div>
                <ul className="mt-3 space-y-2 text-xs text-[#1F1814]/75">
                  {SALON_INFO.amenities.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#4D6B5B] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1814]">
                  <Accessibility className="h-4 w-4 text-[#B26B4D]" />
                  Access &amp; Parking Note
                </div>
                <p className="mt-3 text-xs text-[#1F1814]/75 leading-relaxed">
                  {SALON_INFO.accessibilityNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
