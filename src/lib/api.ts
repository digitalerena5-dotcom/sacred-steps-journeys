import { useEffect, useState } from 'react';
import { packages as fallbackPackages, type UmrahPackage } from '@/data/packages';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export interface AdminUser {
  id: string;
  name: string;
  username: string;
  email: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'STAFF';
}

export interface DashboardStats {
  totalHajjPackages: number;
  totalUmrahPackages: number;
  totalPackages: number;
  activePackages: number;
  totalFlights: number;
  availableFlights: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  totalRevenue: number;
  recentBookings?: any[];
  recentAuditLogs?: any[];
}

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('ssj_erp_token');
}

export function setStoredToken(token: string | null) {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem('ssj_erp_token', token);
  } else {
    localStorage.removeItem('ssj_erp_token');
  }
}

async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || `API error (${res.status})`);
  }

  return json.data !== undefined ? json.data : json;
}

// Convert backend package format to existing frontend UmrahPackage format
export function mapBackendToFrontendPackage(backendPkg: any): UmrahPackage {
  const price = backendPkg.prices?.[0] || {};
  const basePrice = backendPkg.price || price.basePrice || 0;

  return {
    id: backendPkg.id,
    title: backendPkg.title,
    code: backendPkg.code || backendPkg.id,
    groupCode: backendPkg.groupCode || 'UG-GENERAL',
    airline: backendPkg.airline || 'Standard Airline',
    route: `${backendPkg.departureCity?.slice(0, 3)?.toUpperCase() || 'KHI'}-${backendPkg.arrivalCity?.slice(0, 3)?.toUpperCase() || 'JED'}`,
    from: backendPkg.departureCity?.slice(0, 3)?.toUpperCase() || 'KHI',
    departDate: backendPkg.departureDate || '2026-09-15',
    returnDate: backendPkg.returnDate || null,
    nights: backendPkg.durationNights || 19,
    makkah: {
      name: backendPkg.hotelMakkah || 'Makkah Hotel',
      nights: backendPkg.makkahNights || 11,
      distance: backendPkg.hotels?.find((h: any) => h.city?.toLowerCase().includes('makkah'))?.distanceText || 'Haram Area Shuttle',
    },
    madinah: {
      name: backendPkg.hotelMadinah || 'Madinah Hotel',
      nights: backendPkg.madinahNights || 8,
      distance: backendPkg.hotels?.find((h: any) => h.city?.toLowerCase().includes('madinah'))?.distanceText || 'Masjid Nabawi Area',
    },
    prices: {
      sharing: price.sharingRoomPrice ?? basePrice,
      quad: price.quadRoomPrice ?? basePrice,
      triple: price.tripleRoomPrice ?? Math.round(basePrice * 1.05),
      double: price.doubleRoomPrice ?? Math.round(basePrice * 1.15),
      infant: price.infantPrice ?? 78000,
    },
    seatsLeft: backendPkg.availableSeats ?? 15,
    status: backendPkg.isAvailable ? 'Available' : 'Sold Out',
    ziyarat: backendPkg.inclusions?.map((inc: any) => inc.title) || [
      'Taif Ziyarat',
      'Umrah from Taif',
      'Makkah Ziyarat',
      'Madina Ziyarat',
    ],
  };
}

// React Hook to fetch packages with automatic fallback to static inventory
export function usePackages() {
  const [packages, setPackages] = useState<UmrahPackage[]>(fallbackPackages);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        const data = await apiFetch('/packages');
        if (isMounted && Array.isArray(data) && data.length > 0) {
          const mapped = data.map(mapBackendToFrontendPackage);
          setPackages(mapped);
          setError(null);
        }
      } catch (err: any) {
        // Graceful fallback to initial packages
        console.warn('Backend packages API unreachable, using static fallback:', err.message);
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  return { packages, loading, error };
}

// Admin API client
export const adminApi = {
  login: async (identifier: string, password: string): Promise<{ token: string; user: AdminUser }> => {
    const res = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ identifier, password }),
    });
    setStoredToken(res.accessToken);
    return { token: res.accessToken, user: res.user };
  },

  getMe: async (): Promise<AdminUser> => {
    return apiFetch('/auth/me');
  },

  logout: async () => {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } finally {
      setStoredToken(null);
    }
  },

  getStats: async (): Promise<DashboardStats> => {
    return apiFetch('/dashboard/stats');
  },

  getPackages: async (query?: any) => {
    const qs = new URLSearchParams(query).toString();
    return apiFetch(`/admin/packages${qs ? `?${qs}` : ''}`);
  },

  createPackage: async (pkgData: any) => {
    return apiFetch('/admin/packages', {
      method: 'POST',
      body: JSON.stringify(pkgData),
    });
  },

  updatePackage: async (id: string, pkgData: any) => {
    return apiFetch(`/admin/packages/${id}`, {
      method: 'PUT',
      body: JSON.stringify(pkgData),
    });
  },

  updatePackagePricing: async (id: string, pricing: any) => {
    return apiFetch(`/admin/packages/${id}/pricing`, {
      method: 'PATCH',
      body: JSON.stringify(pricing),
    });
  },

  updatePackageStatus: async (id: string, statusData: any) => {
    return apiFetch(`/admin/packages/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(statusData),
    });
  },

  deletePackage: async (id: string) => {
    return apiFetch(`/admin/packages/${id}`, {
      method: 'DELETE',
    });
  },

  getFlights: async () => {
    return apiFetch('/flights');
  },

  createFlight: async (flightData: any) => {
    return apiFetch('/flights', {
      method: 'POST',
      body: JSON.stringify(flightData),
    });
  },

  updateFlight: async (id: string, flightData: any) => {
    return apiFetch(`/flights/${id}`, {
      method: 'PUT',
      body: JSON.stringify(flightData),
    });
  },

  deleteFlight: async (id: string) => {
    return apiFetch(`/flights/${id}`, {
      method: 'DELETE',
    });
  },

  getBookings: async (query?: any) => {
    const qs = new URLSearchParams(query).toString();
    return apiFetch(`/bookings${qs ? `?${qs}` : ''}`);
  },

  updateBookingStatus: async (id: string, status: any) => {
    return apiFetch(`/bookings/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(status),
    });
  },

  getHotels: async () => {
    return apiFetch('/hotels');
  },

  createHotel: async (hotelData: any) => {
    return apiFetch('/hotels', {
      method: 'POST',
      body: JSON.stringify(hotelData),
    });
  },

  getAuditLogs: async () => {
    return apiFetch('/admin/audit-logs');
  },
};
