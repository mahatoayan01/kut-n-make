import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Search, Sparkles } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES_CATALOG, ServiceCategory } from '../data/salonData';
import { ServiceCard } from '../components/ServiceCard';
import { useBooking } from '../context/BookingContext';

export const ServicesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { cartServices, totalDurationMins } = useBooking();

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES_CATALOG.filter((service) => {
      const matchesCat = selectedCategory === 'All' || service.category === selectedCategory;
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-[#FAF6F0] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#1F1814] text-[#FAF6F0] py-14 sm:py-20 border-b border-[#B68D40]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              <Sparkles className="h-3.5 w-3.5" />
              Services Menu
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold">
              Hair, Bridal, Nails &amp; <span className="italic font-normal text-[#C9A45C]">Care</span>
            </h1>
            <p className="text-sm sm:text-base text-[#FAF6F0]/75 leading-relaxed">
              Browse every service offered at Kut n Make Salon &amp; Academy. Select services to
              build your appointment request—our team confirms final pricing during your personal
              consultation.
            </p>
          </div>

          {cartServices.length > 0 && (
            <div className="rounded-2xl border border-[#C9A45C]/35 bg-[#2A201B] p-4 sm:p-5 flex items-center justify-between gap-5">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#C9A45C]">
                  Selected for Booking
                </div>
                <div className="mt-1 text-sm font-semibold">
                  {cartServices.length} service{cartServices.length > 1 ? 's' : ''} · Est.{' '}
                  {totalDurationMins} mins
                </div>
              </div>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1F1814] hover:bg-[#d8b46d] transition-colors shrink-0"
              >
                <Calendar className="h-4 w-4" />
                Proceed to Book
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-20 z-30 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#1F1814]/10 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#1F1814] text-[#FAF6F0]'
                  : 'bg-[#F2EBE0] text-[#1F1814]/80 hover:bg-[#e8decb]'
              }`}
            >
              All ({SERVICES_CATALOG.length})
            </button>
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#1F1814] text-[#FAF6F0]'
                    : 'bg-[#F2EBE0] text-[#1F1814]/80 hover:bg-[#e8decb]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="h-4 w-4 text-[#1F1814]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hair, bridal, nails..."
              aria-label="Search salon services"
              className="w-full rounded-full border border-[#1F1814]/15 bg-white pl-10 pr-4 py-2 text-sm text-[#1F1814] placeholder:text-[#1F1814]/45 focus:border-[#B68D40] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredServices.length === 0 ? (
            <div className="rounded-2xl border border-[#1F1814]/10 bg-[#F2EBE0]/60 p-10 text-center">
              <p className="font-serif text-2xl text-[#1F1814]">No matching services found.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-full bg-[#1F1814] px-5 py-2 text-xs font-semibold text-[#FAF6F0]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} theme="light" />
              ))}
            </div>
          )}

          {/* Transparency Note */}
          <div className="mt-12 rounded-2xl border border-[#B68D40]/30 bg-[#F2EBE0]/75 p-6 text-xs sm:text-sm text-[#1F1814]/75">
            <strong className="text-[#1F1814]">Pricing &amp; Photo Note:</strong> Where exact rates
            were not published on Google Maps, services are marked{' '}
            <em>On consultation [Edit price]</em> so you can insert your full rate card in{' '}
            <code className="font-mono text-xs">src/data/salonData.ts</code>. Cards tagged{' '}
            <span className="font-semibold text-[#4D6B5B]">Sample Image</span> use placeholder
            service visuals until replaced with Kut n Make Salon photos.
          </div>
        </div>
      </section>
    </div>
  );
};
