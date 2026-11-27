import React from 'react';
import { Check, Clock, Plus } from 'lucide-react';
import { ServiceItem } from '../data/salonData';
import { useBooking } from '../context/BookingContext';

interface ServiceCardProps {
  service: ServiceItem;
  theme?: 'light' | 'dark';
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, theme = 'light' }) => {
  const { cartServiceIds, toggleServiceInBooking } = useBooking();
  const isAdded = cartServiceIds.includes(service.id);

  const isDark = theme === 'dark';

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
        isDark
          ? 'bg-[#2A201B] border-[#C9A45C]/20 hover:border-[#C9A45C]/50 text-[#FAF6F0]'
          : 'bg-white/80 border-[#1F1814]/10 hover:border-[#B68D40]/45 text-[#1F1814] editorial-shadow'
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F2EBE0]">
        <img
          src={service.imageSrc}
          alt={service.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#1F1814]/82 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-[#FAF6F0]">
            {service.category}
          </span>
          {service.isSampleImage && (
            <span className="rounded-full bg-[#FAF6F0]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#4D6B5B]">
              Sample Image
            </span>
          )}
        </div>
        {service.popular && (
          <span className="absolute top-3 right-3 rounded-full bg-[#C9A45C] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1F1814]">
            Popular
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl sm:text-2xl font-semibold leading-snug">
            {service.name}
          </h3>
        </div>

        <p
          className={`mt-2.5 text-sm leading-relaxed flex-1 ${
            isDark ? 'text-[#FAF6F0]/75' : 'text-[#1F1814]/75'
          }`}
        >
          {service.description}
        </p>

        <div
          className={`mt-5 pt-4 border-t flex flex-col gap-3 ${
            isDark ? 'border-[#FAF6F0]/10' : 'border-[#1F1814]/10'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <div
                className={`text-sm font-semibold ${
                  isDark ? 'text-[#C9A45C]' : 'text-[#1F1814]'
                }`}
              >
                {service.priceDisplay}
              </div>
              <div
                className={`text-[11px] mt-0.5 ${
                  isDark ? 'text-[#FAF6F0]/55' : 'text-[#1F1814]/55'
                }`}
              >
                {service.priceNote}
              </div>
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium shrink-0 ${
                isDark
                  ? 'bg-[#1F1814] text-[#FAF6F0]/80'
                  : 'bg-[#F2EBE0] text-[#1F1814]/80'
              }`}
            >
              <Clock className="h-3.5 w-3.5 text-[#B68D40]" />
              {service.durationMins} mins
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleServiceInBooking(service.id)}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all cursor-pointer ${
              isAdded
                ? 'bg-[#4D6B5B] text-[#FAF6F0] hover:bg-[#3f5a4c]'
                : isDark
                  ? 'bg-[#C9A45C] text-[#1F1814] hover:bg-[#d8b46d]'
                  : 'bg-[#1F1814] text-[#FAF6F0] hover:bg-[#342821]'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>Added to Booking</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>Add to Booking</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
