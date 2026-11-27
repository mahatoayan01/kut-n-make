import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  GOOGLE_REVIEWS,
  INSTAGRAM_PLACEHOLDER_FEED,
  SALON_FAQS,
  SALON_GALLERY,
  SALON_INFO,
  SALON_PACKAGES,
  SERVICE_CATEGORIES,
  SERVICES_CATALOG,
  ServiceCategory,
  TEAM_MEMBERS,
} from '../data/salonData';
import { ServiceCard } from '../components/ServiceCard';

export const HomePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'Popular' | ServiceCategory>('Popular');
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(SALON_FAQS[0].id);

  const displayedServices =
    activeCategory === 'Popular'
      ? SERVICES_CATALOG.filter((s) => s.popular).slice(0, 6)
      : SERVICES_CATALOG.filter((s) => s.category === activeCategory);

  const realGalleryPhotos = SALON_GALLERY.filter((item) => !item.isSample);
  const filteredGallery =
    galleryFilter === 'All'
      ? realGalleryPhotos.slice(0, 6)
      : realGalleryPhotos.filter((item) => item.category === galleryFilter);

  return (
    <div>
      {/* 1. ASYMMETRIC EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-[#FAF6F0] pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Subtle botanical watermark line accent */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#B68D40]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#4D6B5B]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl sm:rounded-full border border-[#B68D40]/35 bg-[#F2EBE0] px-4 py-1.5 text-xs font-medium text-[#1F1814]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#4D6B5B]" />
                <span>Byculla East · Opp. Gloria Church</span>
              </span>
              <span className="hidden sm:inline text-[#1F1814]/35">•</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#1F1814]">
                <Star className="h-3.5 w-3.5 fill-[#B68D40] text-[#B68D40]" />
                {SALON_INFO.rating} ({SALON_INFO.reviewCount} Google Reviews)
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-[#1F1814]">
              Thoughtful Hair,{' '}
              <span className="italic font-normal text-[#B68D40]">Bridal Artistry</span> &amp;
              Unisex Care
            </h1>

            <p className="text-base sm:text-lg text-[#1F1814]/75 leading-relaxed max-w-xl">
              Led by <strong className="font-semibold text-[#1F1814]">Shirin Merchant</strong> with
              over 25 years of experience in hair and makeup, Kut n Make Salon pairs personal shade
              and style consultations with precision cuts, bridal updos, nail artistry, and serene
              skin care in the heart of Byculla East.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/book"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1F1814] px-7 py-3.5 text-sm font-semibold text-[#FAF6F0] hover:bg-[#342821] transition-all shadow-md"
              >
                <Calendar className="h-4 w-4 text-[#C9A45C]" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#1F1814]/25 bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#1F1814] hover:border-[#B68D40] hover:bg-[#F2EBE0] transition-all"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Compact Salon Metadata Strip */}
            <div className="pt-4 border-t border-[#1F1814]/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <div className="uppercase tracking-wider text-[#4D6B5B] font-semibold">Hours</div>
                <div className="mt-1 font-medium text-[#1F1814]">Tue – Sun, 10:30 AM – 7:30 PM</div>
                <div className="text-[#1F1814]/60">Closed Mondays</div>
              </div>
              <div>
                <div className="uppercase tracking-wider text-[#4D6B5B] font-semibold">
                  Specialties
                </div>
                <div className="mt-1 font-medium text-[#1F1814]">Color, Cuts, Bridal &amp; Nails</div>
                <div className="text-[#1F1814]/60">Unisex Salon &amp; Academy</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="uppercase tracking-wider text-[#4D6B5B] font-semibold">
                  Direct Desk
                </div>
                <a
                  href={SALON_INFO.contact.phoneHref}
                  className="mt-1 block font-medium text-[#1F1814] hover:text-[#B68D40]"
                >
                  {SALON_INFO.contact.phoneDisplay}
                </a>
                <a
                  href={SALON_INFO.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4D6B5B] underline underline-offset-2"
                >
                  WhatsApp Chat
                </a>
              </div>
            </div>
          </div>

          {/* Right Framed Dual-Image Showcase (100% Real Google Maps Salon Photos) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#B68D40]/30 bg-[#F2EBE0] editorial-shadow aspect-[4/3] sm:aspect-[5/4]">
              <img
                src="/images/kut-n-make-interior-floor.jpg"
                alt="Kut n Make Salon main styling floor with gold-framed LED mirrors and brown leather chairs"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1814]/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-end justify-end">
                <div className="rounded-xl bg-[#1F1814]/88 backdrop-blur-md px-4 py-2.5 text-[#FAF6F0] border border-[#C9A45C]/30 text-right">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#C9A45C]">
                    Real Salon Space
                  </div>
                  <div className="text-xs sm:text-sm font-medium mt-0.5">
                    Yusuf Chambers · Byculla East
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Inset Bridal Card */}
            <div className="hidden sm:block absolute -bottom-7 -left-6 w-48 rounded-2xl overflow-hidden border-2 border-[#FAF6F0] bg-[#1F1814] shadow-xl animate-float-slow">
              <div className="aspect-square overflow-hidden">
                <img
                  src="/images/kut-n-make-bridal-updo-01.jpg"
                  alt="Bridal textured updo with pearl pins created at Kut n Make Salon"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-3 py-2 text-[11px] text-[#FAF6F0]">
                <div className="font-semibold text-[#C9A45C]">Bridal Artistry</div>
                <div className="text-[#FAF6F0]/75">By Shirin Merchant</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT & CHECKERBOARD HERITAGE STORY */}
      <section className="py-16 sm:py-24 bg-[#F2EBE0]/65 border-y border-[#1F1814]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-[#1F1814]/10 aspect-[4/5] bg-[#FAF6F0]">
                  <img
                    src="/images/kut-n-make-reception-lounge.jpg"
                    alt="Kut n Make Salon reception lounge and consultation area"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-[#1F1814]/10 aspect-[4/5] mt-6 bg-[#FAF6F0]">
                  <img
                    src="/images/kut-n-make-makeup-vanity-wash.jpg"
                    alt="Hollywood bulb-lit makeup vanity and backwash shampoo station inside Kut n Make Salon"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#4D6B5B]">
                <Sparkles className="h-3.5 w-3.5 text-[#B68D40]" />
                About Kut n Make Salon
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-[#1F1814]">
                Consultation-first craft in the heart of{' '}
                <span className="italic font-normal text-[#B68D40]">Byculla East</span>
              </h2>
              <p className="text-base text-[#1F1814]/75 leading-relaxed">
                Situated directly opposite Gloria Church on Dr. Ambedkar Road, Kut n Make Salon
                &amp; Academy blends neighborhood warmth with decades of technical mastery. Whether
                you visit for a subtle everyday trim, a skin-tone-matched hair color makeover,
                wedding family looks, or detailed nail art by Batul &amp; team, every session starts
                by listening closely to your hair health and lifestyle.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-[#FAF6F0] border border-[#1F1814]/10 p-4">
                  <div className="font-serif text-xl font-semibold text-[#1F1814]">
                    Guided Shade &amp; Cut Consults
                  </div>
                  <p className="mt-1 text-xs text-[#1F1814]/70 leading-relaxed">
                    Honest recommendations around texture, hair history, and maintenance rather than
                    one-size-fits-all trends.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FAF6F0] border border-[#1F1814]/10 p-4">
                  <div className="font-serif text-xl font-semibold text-[#1F1814]">
                    Dedicated Private Cabins
                  </div>
                  <p className="mt-1 text-xs text-[#1F1814]/70 leading-relaxed">
                    Separate skin &amp; waxing rooms, terracotta pedicure lounge, and bulb-lit
                    bridal vanity station.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE SERVICES (DEEP ESPRESSO EDITORIAL BAND) */}
      <section className="py-16 sm:py-24 bg-[#1F1814] text-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#FAF6F0]/12">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
                Service Menu
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold">
                Curated Hair, Bridal, <span className="italic font-normal text-[#C9A45C]">Nails</span> &amp; Skin Care
              </h2>
              <p className="text-sm sm:text-base text-[#FAF6F0]/70">
                Add any service directly to your appointment request. Verified client-reported
                price ranges are shown where available; placeholder tags mark items awaiting your
                exact rate card.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-[#C9A45C]/50 px-5 py-2.5 text-sm font-medium text-[#C9A45C] hover:bg-[#342821] transition-colors"
            >
              <span>View Full Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 py-8">
            <button
              type="button"
              onClick={() => setActiveCategory('Popular')}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeCategory === 'Popular'
                  ? 'bg-[#C9A45C] text-[#1F1814]'
                  : 'bg-[#2A201B] text-[#FAF6F0]/75 border border-[#FAF6F0]/12 hover:border-[#C9A45C]/40'
              }`}
            >
              Popular Picks
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#C9A45C] text-[#1F1814]'
                    : 'bg-[#2A201B] text-[#FAF6F0]/75 border border-[#FAF6F0]/12 hover:border-[#C9A45C]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedServices.map((service) => (
              <ServiceCard key={service.id} service={service} theme="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRIDAL & OCCASION PACKAGES */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#4D6B5B]">
                Bridal &amp; Celebrations
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1814]">
                Packages &amp; Event Styling
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#1F1814]/65 max-w-md">
              Tailored packages for brides, mothers of the bride, and complete hair transformations.
              Rates marked as placeholders can be customized in the data file.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SALON_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#1F1814]/12 bg-[#F2EBE0]/65 editorial-shadow"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E6DDD0]">
                  <img
                    src={pkg.imageSrc}
                    alt={pkg.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#1F1814]/85 px-3 py-1 text-[11px] font-semibold text-[#C9A45C]">
                    {pkg.badge}
                  </span>
                </div>
                <div className="flex-1 p-6 flex flex-col">
                  <div className="text-xs font-medium text-[#4D6B5B]">{pkg.durationLabel}</div>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1F1814]">
                    {pkg.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#1F1814]/70">{pkg.subtitle}</p>
                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#1F1814]/80 flex-1">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B68D40] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-4 border-t border-[#1F1814]/10 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-[#1F1814]">{pkg.priceDisplay}</div>
                      <div className="text-[11px] text-[#1F1814]/55">
                        Lead: {pkg.recommendedStylist}
                      </div>
                    </div>
                    <Link
                      to="/book"
                      className="rounded-full bg-[#1F1814] px-4 py-2 text-xs font-semibold text-[#FAF6F0] hover:bg-[#342821] transition-colors"
                    >
                      Inquire &amp; Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REAL WORK & SALON GALLERY */}
      <section className="py-16 sm:py-24 bg-[#F2EBE0]/65 border-y border-[#1F1814]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#4D6B5B]">
                Inside Kut n Make
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1814]">
                Real Salon Spaces &amp; Client Work
              </h2>
              <p className="mt-1 text-sm text-[#1F1814]/70">
                Photographed inside our Byculla East salon and sourced directly from our Google
                Maps listing.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Bridal & Styling', 'Transformations', 'Interior', 'Treatment Rooms'].map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setGalleryFilter(tab)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      galleryFilter === tab
                        ? 'bg-[#1F1814] text-[#FAF6F0]'
                        : 'bg-[#FAF6F0] text-[#1F1814]/75 border border-[#1F1814]/15 hover:border-[#B68D40]'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGallery.map((photo) => (
              <figure
                key={photo.id}
                className="group overflow-hidden rounded-2xl border border-[#1F1814]/10 bg-[#FAF6F0] editorial-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E7DEC9]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#1F1814]">{photo.caption}</span>
                  <span className="shrink-0 rounded-full bg-[#F2EBE0] px-2.5 py-0.5 text-[10px] font-semibold text-[#4D6B5B]">
                    Maps Photo
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEET THE TEAM (REAL STYLISTS NAMED IN GOOGLE REVIEWS — NEUTRAL MONOGRAM CARDS) */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#4D6B5B]">
              The Team
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1814]">
              Specialists Behind Your Appointment
            </h2>
            <p className="mt-2 text-sm text-[#1F1814]/70">
              Meet the stylists and technicians named by Kut n Make clients in their Google Maps
              reviews. Choose your preferred specialist when booking online.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-[#1F1814]/12 bg-white/80 p-6 flex flex-col justify-between editorial-shadow"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="h-12 w-12 rounded-full bg-[#1F1814] text-[#C9A45C] border border-[#B68D40]/45 flex items-center justify-center font-serif text-lg font-semibold shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#1F1814]">
                        {member.name}
                      </h3>
                      <div className="text-xs font-medium text-[#4D6B5B]">{member.role}</div>
                    </div>
                  </div>
                  <p className="mt-4 text-xs font-semibold text-[#1F1814]/85 leading-relaxed">
                    {member.specialty}
                  </p>
                  <p className="mt-2 text-xs text-[#1F1814]/65 leading-relaxed">
                    {member.noteFromReviews}
                  </p>
                </div>
                <Link
                  to={`/book?stylist=${encodeURIComponent(member.name)}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B68D40] hover:text-[#1F1814] transition-colors"
                >
                  <span>Book with {member.name.split(' ')[0]}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INSTAGRAM SHOWCASE (CLEARLY MARKED PLACEHOLDER FEED) */}
      <section className="py-16 bg-[#F2EBE0]/65 border-y border-[#1F1814]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#4D6B5B]">
                <Instagram className="h-3.5 w-3.5 text-[#B68D40]" />
                Instagram Feed · Placeholder Handle
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1F1814]">
                Follow {SALON_INFO.contact.instagramHandlePlaceholder}
              </h2>
              <p className="mt-1 text-xs text-[#1F1814]/65">
                No official Instagram link was listed on Google Maps — update this handle &amp; feed
                inside <code className="font-mono">src/data/salonData.ts</code>.
              </p>
            </div>
            <a
              href={SALON_INFO.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#1F1814]/20 bg-[#FAF6F0] px-4 py-2 text-xs font-semibold text-[#1F1814] hover:border-[#B68D40]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#4D6B5B]" />
              Ask for Recent Looks on WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INSTAGRAM_PLACEHOLDER_FEED.map((post) => (
              <div
                key={post.id}
                className="group relative overflow-hidden rounded-2xl border border-[#1F1814]/10 bg-[#FAF6F0] aspect-square"
              >
                <img
                  src={post.imageSrc}
                  alt={post.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F1814]/80 via-[#1F1814]/10 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-[#FAF6F0]">
                  <span className="text-[10px] uppercase tracking-wider text-[#C9A45C] font-semibold">
                    {post.tag}
                  </span>
                  <p className="text-xs mt-1 leading-snug">{post.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. VERBATIM GOOGLE MAPS CUSTOMER REVIEWS */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#4D6B5B]">
                Google Maps Reviews
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1814]">
                Voices from Our Clients
              </h2>
            </div>
            <a
              href={SALON_INFO.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F2EBE0] border border-[#B68D40]/35 px-4 py-2 text-xs font-semibold text-[#1F1814] hover:border-[#B68D40]"
            >
              <Star className="h-3.5 w-3.5 fill-[#B68D40] text-[#B68D40]" />
              <span>
                {SALON_INFO.rating} ★ across {SALON_INFO.reviewCount} Google Reviews
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GOOGLE_REVIEWS.slice(0, 6).map((rev) => (
              <blockquote
                key={rev.id}
                className="rounded-2xl border border-[#1F1814]/10 bg-white/85 p-6 flex flex-col justify-between editorial-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-[#B68D40] text-[#B68D40]"
                        />
                      ))}
                    </div>
                    {rev.badge && (
                      <span className="rounded-full bg-[#F2EBE0] px-2.5 py-0.5 text-[10px] font-semibold text-[#4D6B5B]">
                        {rev.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-sm text-[#1F1814]/80 leading-relaxed">“{rev.text}”</p>
                </div>

                <footer className="mt-5 pt-4 border-t border-[#1F1814]/10 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-[#1F1814]">{rev.author}</div>
                    <div className="text-[11px] text-[#1F1814]/55">
                      Google Review · {rev.relativeTime}
                    </div>
                  </div>
                  {rev.tags && rev.tags[0] && (
                    <span className="text-[11px] text-[#B68D40] font-medium">{rev.tags[0]}</span>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ & QUICK BOOKING INVITATION */}
      <section className="py-16 sm:py-24 bg-[#1F1814] text-[#FAF6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              Good to Know
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#FAF6F0]/70 leading-relaxed">
              Practical details on hours, consultations, accepted payments, and finding our
              ground-floor entrance opposite Gloria Church in Byculla East.
            </p>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-6 py-3 text-sm font-semibold text-[#1F1814] hover:bg-[#d8b46d] transition-colors"
              >
                <Calendar className="h-4 w-4" />
                Reserve Your Slot
              </Link>
              <Link
                to="/location"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/25 px-5 py-3 text-sm font-medium text-[#FAF6F0] hover:border-[#C9A45C] transition-colors"
              >
                <MapPin className="h-4 w-4 text-[#C9A45C]" />
                Directions &amp; Hours
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {SALON_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#FAF6F0]/12 bg-[#2A201B] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-lg sm:text-xl font-medium text-[#FAF6F0]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#C9A45C] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#FAF6F0]/75 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
