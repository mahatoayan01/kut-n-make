import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  BookingRecord,
  BookingStatus,
  INITIAL_DEMO_BOOKINGS,
  OWNER_DEMO_CREDENTIALS,
  SERVICES_CATALOG,
  ServiceItem,
} from '../data/salonData';

const STORAGE_CART_KEY = 'knm_booking_cart_ids_v1';
const STORAGE_BOOKINGS_KEY = 'knm_demo_bookings_v1';
const STORAGE_OWNER_KEY = 'knm_owner_authed_v1';

interface BookingContextValue {
  cartServiceIds: string[];
  cartServices: ServiceItem[];
  totalDurationMins: number;
  totalDepositInr: number;
  addServiceToBooking: (serviceId: string) => void;
  removeServiceFromBooking: (serviceId: string) => void;
  toggleServiceInBooking: (serviceId: string) => void;
  clearCart: () => void;
  bookings: BookingRecord[];
  createBooking: (booking: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>) => BookingRecord;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  isOwnerAuthenticated: boolean;
  loginOwner: (email: string, passcode: string) => boolean;
  logoutOwner: () => void;
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartServiceIds, setCartServiceIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_CART_KEY, ['svc-precision-haircut'])
  );

  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    safeReadStorage<BookingRecord[]>(STORAGE_BOOKINGS_KEY, INITIAL_DEMO_BOOKINGS)
  );

  const [isOwnerAuthenticated, setIsOwnerAuthenticated] = useState<boolean>(() =>
    safeReadStorage<boolean>(STORAGE_OWNER_KEY, false)
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartServiceIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartServiceIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_OWNER_KEY, JSON.stringify(isOwnerAuthenticated));
    } catch {
      // Ignore storage quota errors
    }
  }, [isOwnerAuthenticated]);

  const cartServices = useMemo(
    () =>
      cartServiceIds
        .map((id) => SERVICES_CATALOG.find((s) => s.id === id))
        .filter((item): item is ServiceItem => Boolean(item)),
    [cartServiceIds]
  );

  const totalDurationMins = useMemo(
    () => cartServices.reduce((sum, s) => sum + s.durationMins, 0),
    [cartServices]
  );

  const totalDepositInr = useMemo(
    () => cartServices.reduce((sum, s) => sum + s.bookingDepositInr, 0),
    [cartServices]
  );

  const addServiceToBooking = (serviceId: string) => {
    setCartServiceIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
  };

  const removeServiceFromBooking = (serviceId: string) => {
    setCartServiceIds((prev) => prev.filter((id) => id !== serviceId));
  };

  const toggleServiceInBooking = (serviceId: string) => {
    setCartServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const clearCart = () => setCartServiceIds([]);

  const createBooking = (
    input: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>
  ): BookingRecord => {
    const newBooking: BookingRecord = {
      ...input,
      id: `KNM-${Math.floor(2500 + Math.random() * 7400)}`,
      createdAt: new Date().toISOString(),
      status: 'Pending',
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        const nextPaymentStatus =
          status === 'Cancelled' && b.payment.status === 'Demo Paid'
            ? 'Refunded (Demo)'
            : b.payment.status;
        return {
          ...b,
          status,
          payment: {
            ...b.payment,
            status: nextPaymentStatus,
          },
        };
      })
    );
  };

  const loginOwner = (email: string, passcode: string) => {
    const ok =
      email.trim().toLowerCase() === OWNER_DEMO_CREDENTIALS.email.toLowerCase() &&
      passcode === OWNER_DEMO_CREDENTIALS.passcode;
    if (ok) {
      setIsOwnerAuthenticated(true);
    }
    return ok;
  };

  const logoutOwner = () => {
    setIsOwnerAuthenticated(false);
  };

  return (
    <BookingContext.Provider
      value={{
        cartServiceIds,
        cartServices,
        totalDurationMins,
        totalDepositInr,
        addServiceToBooking,
        removeServiceFromBooking,
        toggleServiceInBooking,
        clearCart,
        bookings,
        createBooking,
        updateBookingStatus,
        isOwnerAuthenticated,
        loginOwner,
        logoutOwner,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return ctx;
}
