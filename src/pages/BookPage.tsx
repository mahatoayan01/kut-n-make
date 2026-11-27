import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  MessageCircle,
  Plus,
  Trash2,
  User,
} from 'lucide-react';
import {
  BookingRecord,
  SALON_INFO,
  SERVICES_CATALOG,
  TEAM_MEMBERS,
  TIME_SLOTS,
} from '../data/salonData';
import { useBooking } from '../context/BookingContext';

interface DateChip {
  iso: string;
  dayShort: string;
  dateNum: string;
  monthShort: string;
}

function getUpcomingOpenDates(count = 8): DateChip[] {
  const chips: DateChip[] = [];
  const d = new Date();
  let guard = 0;
  while (chips.length < count && guard < 20) {
    // Monday is closed (getDay() === 1)
    if (d.getDay() !== 1) {
      chips.push({
        iso: d.toISOString().slice(0, 10),
        dayShort: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        dateNum: d.toLocaleDateString('en-IN', { day: '2-digit' }),
        monthShort: d.toLocaleDateString('en-IN', { month: 'short' }),
      });
    }
    d.setDate(d.getDate() + 1);
    guard += 1;
  }
  return chips;
}

export const BookPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialStylist = searchParams.get('stylist') || 'Any Available Specialist';

  const {
    cartServices,
    totalDurationMins,
    totalDepositInr,
    addServiceToBooking,
    removeServiceFromBooking,
    clearCart,
    createBooking,
  } = useBooking();

  const dateChips = useMemo(() => getUpcomingOpenDates(8), []);
  const [selectedDate, setSelectedDate] = useState<string>(dateChips[0]?.iso || '');
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[1]);
  const [selectedStylist, setSelectedStylist] = useState<string>(initialStylist);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMode, setPaymentMode] = useState<'upi' | 'card' | 'salon'>('upi');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const availableAddons = useMemo(
    () => SERVICES_CATALOG.filter((s) => !cartServices.some((c) => c.id === s.id)),
    [cartServices]
  );

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (cartServices.length === 0) {
      setErrorMsg('Please select at least one service to book an appointment.');
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg('Please enter your full name and phone/WhatsApp number.');
      return;
    }

    const methodLabel =
      paymentMode === 'upi'
        ? 'Google Pay / UPI (Demo)'
        : paymentMode === 'card'
          ? 'Card Reservation (Demo)'
          : 'Pay at Salon (Demo)';

    const created = createBooking({
      appointmentDate: selectedDate,
      timeSlot: selectedSlot,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || 'guest@kutnmake.demo',
      stylistName: selectedStylist,
      services: cartServices.map((s) => ({
        id: s.id,
        name: s.name,
        durationMins: s.durationMins,
        priceDisplay: s.priceDisplay,
        depositInr: s.bookingDepositInr,
      })),
      notes: notes.trim(),
      payment: {
        method: methodLabel,
        amountInr: totalDepositInr,
        status: paymentMode === 'salon' ? 'Pay at Salon' : 'Demo Paid',
        reference: `DEMO-${paymentMode.toUpperCase()}-${Math.floor(10000 + Math.random() * 89999)}`,
        paidAt:
          paymentMode === 'salon'
            ? 'Due at salon'
            : new Date().toLocaleString('en-IN', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              }),
      },
    });

    setConfirmedBooking(created);
    clearCart();
  };

  if (confirmedBooking) {
    return (
      <div className="bg-[#FAF6F0] min-h-screen py-14 sm:py-20">
        <div className="mx-auto max-w-2xl px-4">
          <div className="rounded-3xl border border-[#B68D40]/35 bg-white p-7 sm:p-10 editorial-shadow space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-[#4D6B5B]/15 text-[#4D6B5B] flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4D6B5B]">
                  Demo Booking Confirmed
                </span>
                <h1 className="font-serif text-3xl font-semibold text-[#1F1814]">
                  Request #{confirmedBooking.id}
                </h1>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F2EBE0] p-4 text-xs text-[#1F1814]/80 border border-[#B68D40]/30">
              <strong>Demo Checkout Notice:</strong> This is a frontend reservation demo—no real
              online payment was processed. Your booking is visible in the{' '}
              <Link to="/owner/login" className="underline font-semibold text-[#1F1814]">
                Owner Dashboard
              </Link>
              . For live confirmation with Kut n Make Salon, tap WhatsApp below.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-y border-[#1F1814]/10 py-5">
              <div>
                <div className="text-xs text-[#1F1814]/55">Date &amp; Time</div>
                <div className="font-semibold text-[#1F1814] mt-0.5">
                  {confirmedBooking.appointmentDate} · {confirmedBooking.timeSlot}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#1F1814]/55">Preferred Specialist</div>
                <div className="font-semibold text-[#1F1814] mt-0.5">
                  {confirmedBooking.stylistName}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#1F1814]/55">Client</div>
                <div className="font-semibold text-[#1F1814] mt-0.5">
                  {confirmedBooking.customerName} ({confirmedBooking.customerPhone})
                </div>
              </div>
              <div>
                <div className="text-xs text-[#1F1814]/55">Demo Payment Status</div>
                <div className="font-semibold text-[#4D6B5B] mt-0.5">
                  {confirmedBooking.payment.status} · ₹{confirmedBooking.payment.amountInr} (
                  {confirmedBooking.payment.reference})
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1F1814]/60 mb-2">
                Selected Services
              </div>
              <ul className="space-y-1.5 text-sm">
                {confirmedBooking.services.map((s) => (
                  <li key={s.id} className="flex items-center justify-between">
                    <span>{s.name}</span>
                    <span className="text-xs text-[#1F1814]/65">{s.durationMins} mins</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SALON_INFO.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#4D6B5B] px-6 py-3 text-sm font-semibold text-[#FAF6F0]"
              >
                <MessageCircle className="h-4 w-4" />
                Confirm via WhatsApp
              </a>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#1F1814]/20 px-6 py-3 text-sm font-semibold text-[#1F1814]"
              >
                Back to Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6F0] min-h-screen">
      {/* Header */}
      <section className="bg-[#1F1814] text-[#FAF6F0] py-12 sm:py-16 border-b border-[#B68D40]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
            Appointment Desk
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold">
            Book Your <span className="italic font-normal text-[#C9A45C]">Visit</span>
          </h1>
          <p className="text-sm text-[#FAF6F0]/75 max-w-2xl">
            Pick your preferred open day (Tue–Sun, closed Mondays), time slot, and stylist. Online
            checkout below is a <strong>demo-only preview</strong> with placeholder reservation
            deposits.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <form
          onSubmit={handleConfirmBooking}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Left Configuration Steps */}
          <div className="lg:col-span-7 space-y-7">
            {/* Step 1: Date */}
            <div className="rounded-2xl border border-[#1F1814]/12 bg-white/90 p-6 editorial-shadow">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="font-serif text-2xl font-semibold text-[#1F1814] flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[#B68D40]" />
                  1. Choose Date (Tue – Sun)
                </h2>
                <span className="text-xs text-[#B26B4D] font-medium">Closed Mondays</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                {dateChips.map((chip) => {
                  const active = selectedDate === chip.iso;
                  return (
                    <button
                      key={chip.iso}
                      type="button"
                      onClick={() => setSelectedDate(chip.iso)}
                      className={`rounded-xl border p-2.5 text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1F1814] text-[#FAF6F0] border-[#1F1814]'
                          : 'bg-[#FAF6F0] text-[#1F1814] border-[#1F1814]/12 hover:border-[#B68D40]'
                      }`}
                    >
                      <div
                        className={`text-[10px] uppercase font-semibold ${
                          active ? 'text-[#C9A45C]' : 'text-[#1F1814]/55'
                        }`}
                      >
                        {chip.dayShort}
                      </div>
                      <div className="text-base font-bold mt-0.5">{chip.dateNum}</div>
                      <div className="text-[10px] opacity-75">{chip.monthShort}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Time Slot */}
            <div className="rounded-2xl border border-[#1F1814]/12 bg-white/90 p-6 editorial-shadow">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1814] flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-[#B68D40]" />
                2. Select Time Slot
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {TIME_SLOTS.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-full border px-3 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#C9A45C] text-[#1F1814] border-[#B68D40] font-semibold'
                          : 'bg-[#FAF6F0] text-[#1F1814] border-[#1F1814]/12 hover:border-[#B68D40]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Stylist */}
            <div className="rounded-2xl border border-[#1F1814]/12 bg-white/90 p-6 editorial-shadow">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1814] flex items-center gap-2 mb-4">
                <User className="h-5 w-5 text-[#B68D40]" />
                3. Preferred Specialist
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedStylist('Any Available Specialist')}
                  className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    selectedStylist === 'Any Available Specialist'
                      ? 'bg-[#1F1814] text-[#FAF6F0] border-[#1F1814]'
                      : 'bg-[#FAF6F0] border-[#1F1814]/12 hover:border-[#B68D40]'
                  }`}
                >
                  <div className="text-sm font-semibold">Any Available Specialist</div>
                  <div className="text-xs opacity-70 mt-0.5">Fastest slot matching</div>
                </button>
                {TEAM_MEMBERS.map((member) => {
                  const active = selectedStylist === member.name;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setSelectedStylist(member.name)}
                      className={`rounded-xl border p-3.5 text-left flex items-center gap-3 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1F1814] text-[#FAF6F0] border-[#1F1814]'
                          : 'bg-[#FAF6F0] border-[#1F1814]/12 hover:border-[#B68D40]'
                      }`}
                    >
                      <span className="h-9 w-9 rounded-full bg-[#B68D40]/20 text-[#C9A45C] flex items-center justify-center font-serif font-semibold text-sm shrink-0">
                        {member.initials}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{member.name}</div>
                        <div className="text-[11px] opacity-70 truncate">{member.role}</div>
                      </div>
                      {active && <Check className="h-4 w-4 text-[#C9A45C] ml-auto shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Client Details */}
            <div className="rounded-2xl border border-[#1F1814]/12 bg-white/90 p-6 editorial-shadow space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1814]">
                4. Your Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Sana Merchant"
                    className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F1814]/70 mb-1.5">
                  Hair / Skin / Bridal Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention hair length, recent coloring, allergies/skin sensitivity, or event date..."
                  className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF6F0] px-4 py-2.5 text-sm focus:border-[#B68D40] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Summary & Demo Checkout Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#B68D40]/35 bg-[#1F1814] text-[#FAF6F0] p-6 sm:p-7 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-[#FAF6F0]">
                  Service Summary
                </h2>
                <span className="rounded-full bg-[#342821] px-3 py-1 text-xs text-[#C9A45C]">
                  Est. {totalDurationMins} mins
                </span>
              </div>

              {cartServices.length === 0 ? (
                <div className="rounded-2xl border border-[#FAF6F0]/15 bg-[#2A201B] p-4 text-xs text-[#FAF6F0]/75">
                  No services selected yet. Pick one below or visit the{' '}
                  <Link to="/services" className="text-[#C9A45C] underline">
                    Services Menu
                  </Link>
                  .
                </div>
              ) : (
                <ul className="space-y-3 divide-y divide-[#FAF6F0]/10">
                  {cartServices.map((svc) => (
                    <li key={svc.id} className="pt-3 first:pt-0 flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-medium text-[#FAF6F0]">{svc.name}</div>
                        <div className="text-xs text-[#FAF6F0]/60 mt-0.5">
                          {svc.durationMins} mins · {svc.priceDisplay}
                        </div>
                        <div className="text-[11px] text-[#C9A45C] mt-0.5">
                          Demo deposit: ₹{svc.bookingDepositInr}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeServiceFromBooking(svc.id)}
                        aria-label={`Remove ${svc.name}`}
                        className="rounded-full p-1.5 text-[#FAF6F0]/55 hover:text-[#FAF6F0] hover:bg-[#342821] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {/* Quick Add Service Dropdown */}
              {availableAddons.length > 0 && (
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FAF6F0]/60 mb-1.5">
                    Add another service
                  </label>
                  <div className="flex gap-2">
                    <select
                      aria-label="Quick add a service"
                      defaultValue=""
                      onChange={(e) => {
                        if (e.target.value) {
                          addServiceToBooking(e.target.value);
                          e.target.value = '';
                        }
                      }}
                      className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#2A201B] px-3 py-2 text-xs text-[#FAF6F0] focus:border-[#C9A45C] focus:outline-none"
                    >
                      <option value="">+ Select service to add...</option>
                      {availableAddons.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.durationMins}m)
                        </option>
                      ))}
                    </select>
                    <Plus className="h-8 w-8 p-1.5 rounded-xl bg-[#2A201B] text-[#C9A45C] shrink-0" />
                  </div>
                </div>
              )}

              {/* Demo Payment Selector */}
              <div className="pt-4 border-t border-[#FAF6F0]/12 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C] flex items-center gap-1.5">
                    <CreditCard className="h-3.5 w-3.5" />
                    Demo Checkout Only
                  </span>
                  <span className="rounded bg-[#C9A45C]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-[#C9A45C]">
                    No Real Charge
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  {[
                    { id: 'upi' as const, label: 'UPI / GPay' },
                    { id: 'card' as const, label: 'Demo Card' },
                    { id: 'salon' as const, label: 'Pay at Salon' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMode(opt.id)}
                      className={`rounded-xl border py-2.5 px-2 font-medium transition-all cursor-pointer ${
                        paymentMode === opt.id
                          ? 'bg-[#C9A45C] text-[#1F1814] border-[#C9A45C] font-semibold'
                          : 'bg-[#2A201B] text-[#FAF6F0]/80 border-[#FAF6F0]/15'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl bg-[#2A201B] p-3.5 flex items-center justify-between text-sm">
                  <div>
                    <div className="text-xs text-[#FAF6F0]/65">
                      Placeholder Demo Deposit
                    </div>
                    <div className="text-[11px] text-[#FAF6F0]/45">
                      Balance settled at salon after consultation
                    </div>
                  </div>
                  <div className="font-serif text-2xl font-semibold text-[#C9A45C]">
                    ₹{totalDepositInr}
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-[#B26B4D]/25 border border-[#B26B4D] px-3.5 py-2.5 text-xs text-[#FAF6F0] flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-[#C9A45C] shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#C9A45C] py-3.5 px-6 text-sm font-semibold text-[#1F1814] hover:bg-[#d8b46d] transition-colors cursor-pointer"
              >
                {paymentMode === 'salon'
                  ? 'Confirm Demo Appointment (Pay at Salon)'
                  : `Complete Demo Payment (₹${totalDepositInr})`}
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
};
