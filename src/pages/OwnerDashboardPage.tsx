import React, { useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  CalendarCheck,
  CreditCard,
  IndianRupee,
  LogOut,
  Search,
  Users,
} from 'lucide-react';
import { BookingStatus } from '../data/salonData';
import { useBooking } from '../context/BookingContext';

const STATUS_OPTIONS: BookingStatus[] = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_STYLES: Record<BookingStatus, string> = {
  Pending: 'bg-[#C9A45C]/25 text-[#7a5a18] border-[#C9A45C]/50',
  Confirmed: 'bg-[#4D6B5B]/15 text-[#345042] border-[#4D6B5B]/40',
  Completed: 'bg-[#1F1814] text-[#FAF6F0] border-[#1F1814]',
  Cancelled: 'bg-[#B26B4D]/18 text-[#8f4529] border-[#B26B4D]/40',
};

export const OwnerDashboardPage: React.FC = () => {
  const { isOwnerAuthenticated, logoutOwner, bookings, updateBookingStatus } = useBooking();
  const [activeTab, setActiveTab] = useState<'bookings' | 'payments'>('bookings');
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const todayIso = new Date().toISOString().slice(0, 10);

  const metrics = useMemo(() => {
    const todaysAppointments = bookings.filter(
      (b) => b.appointmentDate === todayIso && b.status !== 'Cancelled'
    ).length;

    const totalDemoRevenue = bookings
      .filter((b) => b.status !== 'Cancelled')
      .reduce((sum, b) => sum + b.payment.amountInr, 0);

    const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
    const completedCount = bookings.filter((b) => b.status === 'Completed').length;

    return { todaysAppointments, totalDemoRevenue, pendingCount, completedCount };
  }, [bookings, todayIso]);

  const filteredBookings = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchStatus = statusFilter === 'All' || b.status === statusFilter;
      const matchQuery =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.stylistName.toLowerCase().includes(q) ||
        b.services.some((s) => s.name.toLowerCase().includes(q));
      return matchStatus && matchQuery;
    });
  }, [bookings, statusFilter, searchTerm]);

  if (!isOwnerAuthenticated) {
    return <Navigate to="/owner/login" replace />;
  }

  return (
    <div className="bg-[#FAF6F0] min-h-screen pb-16">
      {/* Header */}
      <section className="bg-[#1F1814] text-[#FAF6F0] py-10 border-b border-[#B68D40]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              Owner Desk · Demo Mode
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
              Kut n Make Bookings &amp; Revenue
            </h1>
            <p className="text-xs text-[#FAF6F0]/65 mt-1">
              Sample bookings + any new reservations submitted via the Book page (stored in browser
              localStorage).
            </p>
          </div>
          <button
            type="button"
            onClick={logoutOwner}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#FAF6F0]/25 px-4 py-2 text-xs font-semibold text-[#FAF6F0] hover:border-[#C9A45C] cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5 text-[#C9A45C]" />
            Sign Out
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[#1F1814]/12 bg-white p-5 editorial-shadow">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#4D6B5B]">
              <span>Today&apos;s Appointments</span>
              <CalendarCheck className="h-4 w-4 text-[#B68D40]" />
            </div>
            <div className="mt-2 font-serif text-4xl font-semibold text-[#1F1814]">
              {metrics.todaysAppointments}
            </div>
            <div className="text-xs text-[#1F1814]/55 mt-1">Active bookings for {todayIso}</div>
          </div>

          <div className="rounded-2xl border border-[#1F1814]/12 bg-white p-5 editorial-shadow">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#4D6B5B]">
              <span>Demo Deposit Revenue</span>
              <IndianRupee className="h-4 w-4 text-[#B68D40]" />
            </div>
            <div className="mt-2 font-serif text-4xl font-semibold text-[#1F1814]">
              ₹{metrics.totalDemoRevenue.toLocaleString('en-IN')}
            </div>
            <div className="text-xs text-[#1F1814]/55 mt-1">Excludes cancelled requests</div>
          </div>

          <div className="rounded-2xl border border-[#1F1814]/12 bg-white p-5 editorial-shadow">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#4D6B5B]">
              <span>Pending Review</span>
              <Users className="h-4 w-4 text-[#B68D40]" />
            </div>
            <div className="mt-2 font-serif text-4xl font-semibold text-[#1F1814]">
              {metrics.pendingCount}
            </div>
            <div className="text-xs text-[#1F1814]/55 mt-1">Awaiting salon confirmation</div>
          </div>

          <div className="rounded-2xl border border-[#1F1814]/12 bg-white p-5 editorial-shadow">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#4D6B5B]">
              <span>Completed Visits</span>
              <CreditCard className="h-4 w-4 text-[#B68D40]" />
            </div>
            <div className="mt-2 font-serif text-4xl font-semibold text-[#1F1814]">
              {metrics.completedCount}
            </div>
            <div className="text-xs text-[#1F1814]/55 mt-1">Total {bookings.length} records</div>
          </div>
        </div>

        {/* Tabs & Search Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('bookings')}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
                activeTab === 'bookings'
                  ? 'bg-[#1F1814] text-[#FAF6F0]'
                  : 'bg-[#F2EBE0] text-[#1F1814]/75'
              }`}
            >
              Online Bookings ({bookings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('payments')}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
                activeTab === 'payments'
                  ? 'bg-[#1F1814] text-[#FAF6F0]'
                  : 'bg-[#F2EBE0] text-[#1F1814]/75'
              }`}
            >
              Payment History (Demo)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(['All', ...STATUS_OPTIONS] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    statusFilter === st
                      ? 'bg-[#C9A45C] text-[#1F1814] font-semibold'
                      : 'bg-white border border-[#1F1814]/15 text-[#1F1814]/75'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-[#1F1814]/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter client, ID, stylist..."
                aria-label="Filter bookings"
                className="rounded-full border border-[#1F1814]/15 bg-white pl-8 pr-4 py-1.5 text-xs focus:border-[#B68D40] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Table Content */}
        {activeTab === 'bookings' ? (
          <div className="overflow-x-auto rounded-2xl border border-[#1F1814]/12 bg-white editorial-shadow">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-[#1F1814]/10 bg-[#F2EBE0]/65 text-[11px] uppercase tracking-wider text-[#1F1814]/70">
                  <th className="py-3.5 px-4">Booking</th>
                  <th className="py-3.5 px-4">Client</th>
                  <th className="py-3.5 px-4">Date &amp; Slot</th>
                  <th className="py-3.5 px-4">Services &amp; Stylist</th>
                  <th className="py-3.5 px-4">Demo Deposit</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1814]/10 text-sm">
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-[#FAF6F0]/60">
                    <td className="py-4 px-4 align-top">
                      <div className="font-mono text-xs font-semibold text-[#1F1814]">
                        {booking.id}
                      </div>
                      <span
                        className={`mt-1.5 inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                          STATUS_STYLES[booking.status]
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 align-top">
                      <div className="font-semibold text-[#1F1814]">{booking.customerName}</div>
                      <div className="text-xs text-[#1F1814]/65">{booking.customerPhone}</div>
                      {booking.notes && (
                        <div className="text-[11px] text-[#4D6B5B] mt-1 max-w-xs">
                          Note: {booking.notes}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4 align-top text-xs">
                      <div className="font-semibold text-[#1F1814]">{booking.appointmentDate}</div>
                      <div className="text-[#1F1814]/65 mt-0.5">{booking.timeSlot}</div>
                    </td>
                    <td className="py-4 px-4 align-top text-xs">
                      <div className="font-semibold text-[#B68D40]">{booking.stylistName}</div>
                      <ul className="mt-1 space-y-0.5 text-[#1F1814]/80">
                        {booking.services.map((s) => (
                          <li key={s.id}>• {s.name}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-4 px-4 align-top text-xs">
                      <div className="font-semibold text-[#1F1814]">
                        ₹{booking.payment.amountInr}
                      </div>
                      <div className="text-[#1F1814]/60">{booking.payment.status}</div>
                    </td>
                    <td className="py-4 px-4 align-top">
                      <select
                        aria-label={`Change status for ${booking.id}`}
                        value={booking.status}
                        onChange={(e) =>
                          updateBookingStatus(booking.id, e.target.value as BookingStatus)
                        }
                        className="rounded-lg border border-[#1F1814]/20 bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium text-[#1F1814] focus:border-[#B68D40] focus:outline-none cursor-pointer"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[#1F1814]/12 bg-white editorial-shadow">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-[#1F1814]/10 bg-[#F2EBE0]/65 text-[11px] uppercase tracking-wider text-[#1F1814]/70">
                  <th className="py-3.5 px-4">Reference</th>
                  <th className="py-3.5 px-4">Booking &amp; Client</th>
                  <th className="py-3.5 px-4">Method (Demo)</th>
                  <th className="py-3.5 px-4">Timestamp</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1814]/10 text-sm">
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-[#FAF6F0]/60">
                    <td className="py-4 px-4 font-mono text-xs font-semibold text-[#1F1814]">
                      {booking.payment.reference}
                    </td>
                    <td className="py-4 px-4 text-xs">
                      <div className="font-semibold text-[#1F1814]">{booking.customerName}</div>
                      <div className="text-[#1F1814]/55">Booking {booking.id}</div>
                    </td>
                    <td className="py-4 px-4 text-xs text-[#1F1814]/80">
                      {booking.payment.method}
                    </td>
                    <td className="py-4 px-4 text-xs text-[#1F1814]/65">
                      {booking.payment.paidAt}
                    </td>
                    <td className="py-4 px-4 font-semibold text-sm text-[#1F1814]">
                      ₹{booking.payment.amountInr}
                    </td>
                    <td className="py-4 px-4 text-xs font-semibold text-[#4D6B5B]">
                      {booking.payment.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
