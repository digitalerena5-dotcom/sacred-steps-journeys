import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import {
  adminApi,
  getStoredToken,
  setStoredToken,
  type AdminUser,
  type DashboardStats,
} from '@/lib/api';
import {
  LayoutDashboard,
  Package,
  Plane,
  CalendarCheck,
  Building2,
  History,
  LogOut,
  Plus,
  Edit2,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  Shield,
  Search,
  Eye,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';

export const Route = createFileRoute('/admin')({
  component: AdminPage,
});

function AdminPage() {
  const [token, setToken] = useState<string | null>(getStoredToken());
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'umrah' | 'hajj' | 'flights' | 'bookings' | 'hotels' | 'audit'>('dashboard');

  // Login form state
  const [identifier, setIdentifier] = useState('admin');
  const [password, setPassword] = useState('AdminPassword2026!');
  const [loginError, setLoginError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Data states
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [packages, setPackages] = useState<any[]>([]);
  const [flights, setFlights] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [hotels, setHotels] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Quick edit price modal
  const [editingPackage, setEditingPackage] = useState<any | null>(null);
  const [priceForm, setPriceForm] = useState({
    basePrice: 0,
    sharingRoomPrice: 0,
    quadRoomPrice: 0,
    tripleRoomPrice: 0,
    doubleRoomPrice: 0,
  });
  const [savingPrice, setSavingPrice] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Check auth on load
  useEffect(() => {
    async function checkAuth() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const profile = await adminApi.getMe();
        setUser(profile);
      } catch (err) {
        setStoredToken(null);
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, [token]);

  // Load section data
  useEffect(() => {
    if (!user) return;
    async function loadData() {
      try {
        if (activeTab === 'dashboard') {
          const s = await adminApi.getStats();
          setStats(s);
        } else if (activeTab === 'umrah' || activeTab === 'hajj') {
          const type = activeTab === 'hajj' ? 'HAJJ' : 'UMRAH';
          const p = await adminApi.getPackages({ type, limit: 50 });
          setPackages(p.items || []);
        } else if (activeTab === 'flights') {
          const f = await adminApi.getFlights();
          setFlights(f || []);
        } else if (activeTab === 'bookings') {
          const b = await adminApi.getBookings({ limit: 50 });
          setBookings(b.items || []);
        } else if (activeTab === 'hotels') {
          const h = await adminApi.getHotels();
          setHotels(h || []);
        } else if (activeTab === 'audit') {
          const a = await adminApi.getAuditLogs();
          setAuditLogs(a || []);
        }
      } catch (err: any) {
        console.error('Failed to load data for tab', activeTab, err);
      }
    }
    loadData();
  }, [user, activeTab, refreshTrigger]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setSubmitting(true);
    try {
      const res = await adminApi.login(identifier, password);
      setToken(res.token);
      setUser(res.user);
      showToast('Logged in successfully!');
    } catch (err: any) {
      setLoginError(err.message || 'Login failed. Please verify credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await adminApi.logout();
    setToken(null);
    setUser(null);
    showToast('Logged out.');
  };

  const handleToggleStatus = async (pkg: any) => {
    const nextStatus = pkg.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    try {
      await adminApi.updatePackageStatus(pkg.id, { status: nextStatus });
      showToast(`Package status set to ${nextStatus}`);
      setRefreshTrigger((v) => v + 1);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleToggleAvailable = async (pkg: any) => {
    try {
      await adminApi.updatePackageStatus(pkg.id, { isAvailable: !pkg.isAvailable });
      showToast(`Package availability updated`);
      setRefreshTrigger((v) => v + 1);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleOpenPriceModal = (pkg: any) => {
    setEditingPackage(pkg);
    const p = pkg.prices?.[0] || {};
    setPriceForm({
      basePrice: pkg.price || p.basePrice || 0,
      sharingRoomPrice: p.sharingRoomPrice || pkg.price || 0,
      quadRoomPrice: p.quadRoomPrice || pkg.price || 0,
      tripleRoomPrice: p.tripleRoomPrice || Math.round(pkg.price * 1.05),
      doubleRoomPrice: p.doubleRoomPrice || Math.round(pkg.price * 1.15),
    });
  };

  const handleSavePrice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPackage) return;
    setSavingPrice(true);
    try {
      await adminApi.updatePackagePricing(editingPackage.id, {
        basePrice: Number(priceForm.basePrice),
        sharingRoomPrice: Number(priceForm.sharingRoomPrice),
        quadRoomPrice: Number(priceForm.quadRoomPrice),
        tripleRoomPrice: Number(priceForm.tripleRoomPrice),
        doubleRoomPrice: Number(priceForm.doubleRoomPrice),
      });
      showToast(`Pricing updated for ${editingPackage.title}`);
      setEditingPackage(null);
      setRefreshTrigger((v) => v + 1);
    } catch (err: any) {
      alert('Error updating price: ' + err.message);
    } finally {
      setSavingPrice(false);
    }
  };

  const handleUpdateBookingStatus = async (id: string, status: string, paymentStatus?: string) => {
    try {
      await adminApi.updateBookingStatus(id, {
        bookingStatus: status,
        ...(paymentStatus ? { paymentStatus } : {}),
      });
      showToast('Booking status updated');
      setRefreshTrigger((v) => v + 1);
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sand-soft">
        <RefreshCw className="h-8 w-8 animate-spin text-emerald-deep" />
      </div>
    );
  }

  // ---------------- LOGIN SCREEN ----------------
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sand-soft px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-border bg-white p-8 shadow-xl">
          <div className="text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-royal/10 text-emerald-deep">
              <Shield className="h-6 w-6" />
            </span>
            <h1 className="mt-4 font-serif text-2xl font-bold text-emerald-deep">
              Sacred Steps ERP
            </h1>
            <p className="mt-1 text-xs text-ink-soft">
              Hajj, Umrah & Flight Management System
            </p>
          </div>

          {loginError && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-700 border border-red-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-ink-deep">
                Username or Email
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-emerald-royal focus:outline-none focus:ring-1 focus:ring-emerald-royal"
                placeholder="admin or admin@sacredsteps.pk"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-deep">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-emerald-royal focus:outline-none focus:ring-1 focus:ring-emerald-royal"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-emerald-deep py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-royal disabled:opacity-50"
            >
              {submitting ? 'Authenticating...' : 'Sign in to ERP'}
            </button>
          </form>

          <div className="mt-6 rounded-lg bg-sand-soft/50 p-3 text-center text-xs text-ink-soft border border-border/50">
            <p className="font-semibold text-ink-deep">Default Setup Credentials:</p>
            <p className="mt-0.5 font-mono text-[11px]">User: admin | Pass: AdminPassword2026!</p>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- ERP MAIN DASHBOARD INTERFACE ----------------
  return (
    <div className="flex min-h-screen bg-sand-soft">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-emerald-deep px-4 py-3 text-xs font-medium text-white shadow-2xl animate-fade-in">
          <CheckCircle className="h-4 w-4 text-emerald-light" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-border bg-emerald-deep text-white flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-emerald-forest/40">
            <h2 className="font-serif text-lg font-bold tracking-tight text-sand-soft">
              Sacred Steps ERP
            </h2>
            <p className="mt-0.5 text-xs text-emerald-light/80">Admin Operations Console</p>
          </div>

          <nav className="p-4 space-y-1 text-sm font-medium">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition ${
                activeTab === 'dashboard' ? 'bg-emerald-forest text-gold-deep font-semibold' : 'text-emerald-light hover:bg-emerald-forest/60'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab('umrah')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition ${
                activeTab === 'umrah' ? 'bg-emerald-forest text-gold-deep font-semibold' : 'text-emerald-light hover:bg-emerald-forest/60'
              }`}
            >
              <Package className="h-4 w-4" />
              Umrah Packages
            </button>

            <button
              onClick={() => setActiveTab('hajj')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition ${
                activeTab === 'hajj' ? 'bg-emerald-forest text-gold-deep font-semibold' : 'text-emerald-light hover:bg-emerald-forest/60'
              }`}
            >
              <Package className="h-4 w-4 text-gold-deep" />
              Hajj Packages
            </button>

            <button
              onClick={() => setActiveTab('flights')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition ${
                activeTab === 'flights' ? 'bg-emerald-forest text-gold-deep font-semibold' : 'text-emerald-light hover:bg-emerald-forest/60'
              }`}
            >
              <Plane className="h-4 w-4" />
              Flights
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition ${
                activeTab === 'bookings' ? 'bg-emerald-forest text-gold-deep font-semibold' : 'text-emerald-light hover:bg-emerald-forest/60'
              }`}
            >
              <CalendarCheck className="h-4 w-4" />
              Bookings & Inquiries
            </button>

            <button
              onClick={() => setActiveTab('hotels')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition ${
                activeTab === 'hotels' ? 'bg-emerald-forest text-gold-deep font-semibold' : 'text-emerald-light hover:bg-emerald-forest/60'
              }`}
            >
              <Building2 className="h-4 w-4" />
              Hotels
            </button>

            <button
              onClick={() => setActiveTab('audit')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition ${
                activeTab === 'audit' ? 'bg-emerald-forest text-gold-deep font-semibold' : 'text-emerald-light hover:bg-emerald-forest/60'
              }`}
            >
              <History className="h-4 w-4" />
              Audit Logs
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-emerald-forest/40">
          <div className="mb-3 px-3">
            <p className="text-xs font-semibold text-white">{user.name}</p>
            <p className="text-[11px] text-emerald-light/70">{user.role} | {user.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-forest/60 py-2 text-xs text-white hover:bg-emerald-forest transition"
            >
              <Eye className="h-3.5 w-3.5" />
              View Site
            </a>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center rounded-lg bg-red-950/40 p-2 text-xs text-red-300 hover:bg-red-900/60 transition"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8">
        {/* Top Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl font-bold text-emerald-deep capitalize">
              {activeTab === 'dashboard' ? 'ERP Overview & KPI Metrics' : `${activeTab} Management`}
            </h1>
            <p className="text-xs text-ink-soft">
              Real-time synchronization with customer-facing Sacred Steps Journeys website.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setRefreshTrigger((v) => v + 1)}
              className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-medium text-ink-deep hover:bg-sand-soft transition shadow-sm"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh Data
            </button>
          </div>
        </div>

        {/* TAB: DASHBOARD */}
        {activeTab === 'dashboard' && stats && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                <p className="text-xs font-medium text-ink-soft">Total Umrah Packages</p>
                <p className="mt-2 text-2xl font-bold text-emerald-deep">{stats.totalUmrahPackages}</p>
                <p className="mt-1 text-[11px] text-emerald-royal font-medium">{stats.activePackages} Published & Active</p>
              </div>

              <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                <p className="text-xs font-medium text-ink-soft">Total Hajj Packages</p>
                <p className="mt-2 text-2xl font-bold text-emerald-deep">{stats.totalHajjPackages}</p>
                <p className="mt-1 text-[11px] text-gold-deep font-medium">Executive & VIP Maktabs</p>
              </div>

              <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                <p className="text-xs font-medium text-ink-soft">Bookings & Inquiries</p>
                <p className="mt-2 text-2xl font-bold text-emerald-deep">{stats.totalBookings}</p>
                <p className="mt-1 text-[11px] text-emerald-forest font-medium">{stats.confirmedBookings} Confirmed | {stats.pendingBookings} Pending</p>
              </div>

              <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
                <p className="text-xs font-medium text-ink-soft">Total Confirmed Revenue</p>
                <p className="mt-2 text-2xl font-bold text-gold-deep">PKR {stats.totalRevenue.toLocaleString()}</p>
                <p className="mt-1 text-[11px] text-ink-soft">From confirmed/paid bookings</p>
              </div>
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <h3 className="font-serif text-base font-bold text-emerald-deep mb-4">Recent Bookings</h3>
                {stats.recentBookings && stats.recentBookings.length > 0 ? (
                  <div className="divide-y divide-border/60">
                    {stats.recentBookings.map((b) => (
                      <div key={b.id} className="py-3 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-semibold text-ink-deep">{b.customerName}</p>
                          <p className="text-ink-soft">{b.package?.title || 'Flight Inquiry'} - Ref: {b.bookingReference}</p>
                        </div>
                        <div className="text-right">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                            b.bookingStatus === 'CONFIRMED' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {b.bookingStatus}
                          </span>
                          <p className="mt-1 font-semibold text-emerald-deep">PKR {b.totalAmount.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-ink-soft">No recent bookings recorded yet.</p>
                )}
              </div>

              <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <h3 className="font-serif text-base font-bold text-emerald-deep mb-4">Recent Audit Activity</h3>
                {stats.recentAuditLogs && stats.recentAuditLogs.length > 0 ? (
                  <div className="divide-y divide-border/60">
                    {stats.recentAuditLogs.map((log) => (
                      <div key={log.id} className="py-2.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-emerald-deep">{log.action}</span>
                          <span className="text-[10px] text-ink-soft">{new Date(log.createdAt).toLocaleTimeString()}</span>
                        </div>
                        <p className="mt-0.5 text-ink-soft text-[11px]">{log.details}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-ink-soft">No audit logs yet.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: UMRAH & HAJJ PACKAGES */}
        {(activeTab === 'umrah' || activeTab === 'hajj') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-border bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 w-72">
                <Search className="h-4 w-4 text-ink-soft" />
                <input
                  type="text"
                  placeholder="Filter packages by title or airline..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-xs focus:outline-none"
                />
              </div>
              <p className="text-xs text-ink-soft font-medium">
                {packages.length} Packages Found
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-sand-soft/60 text-ink-soft uppercase text-[10px] font-semibold">
                  <tr>
                    <th className="p-3.5">Code & Title</th>
                    <th className="p-3.5">Airline / Route</th>
                    <th className="p-3.5">Hotels</th>
                    <th className="p-3.5">Base / Quad Price</th>
                    <th className="p-3.5">Seats</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {packages
                    .filter((p) => !searchTerm || p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.airline?.toLowerCase().includes(searchTerm.toLowerCase()))
                    .map((pkg) => (
                      <tr key={pkg.id} className="hover:bg-sand-soft/30 transition">
                        <td className="p-3.5 font-medium text-ink-deep">
                          <p className="font-semibold text-emerald-deep">{pkg.code || pkg.id}</p>
                          <p className="text-[11px] text-ink-soft max-w-xs truncate">{pkg.title}</p>
                        </td>
                        <td className="p-3.5 text-ink-soft">
                          <p className="font-medium text-ink-deep">{pkg.airline}</p>
                          <p className="text-[11px]">{pkg.departureCity} - {pkg.arrivalCity}</p>
                        </td>
                        <td className="p-3.5 text-[11px] text-ink-soft">
                          <p><strong className="text-ink-deep">Makkah:</strong> {pkg.hotelMakkah}</p>
                          <p><strong className="text-ink-deep">Madinah:</strong> {pkg.hotelMadinah}</p>
                        </td>
                        <td className="p-3.5 font-semibold text-emerald-deep">
                          PKR {(pkg.price || 0).toLocaleString()}
                        </td>
                        <td className="p-3.5">
                          <span className="font-semibold text-ink-deep">{pkg.availableSeats ?? 0}</span>
                        </td>
                        <td className="p-3.5">
                          <div className="flex flex-col gap-1">
                            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                              pkg.status === 'PUBLISHED' ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-100 text-zinc-700'
                            }`}>
                              {pkg.status}
                            </span>
                            <span className={`text-[10px] font-medium ${pkg.isAvailable ? 'text-green-600' : 'text-red-500'}`}>
                              {pkg.isAvailable ? '● Available' : '○ Sold Out'}
                            </span>
                          </div>
                        </td>
                        <td className="p-3.5 text-right space-x-2">
                          <button
                            onClick={() => handleOpenPriceModal(pkg)}
                            className="inline-flex items-center gap-1 rounded bg-emerald-deep px-2.5 py-1 text-[11px] font-medium text-white hover:bg-emerald-royal transition"
                            title="Edit dynamic pricing"
                          >
                            <DollarSign className="h-3 w-3" />
                            Prices
                          </button>
                          <button
                            onClick={() => handleToggleStatus(pkg)}
                            className="rounded border border-border px-2 py-1 text-[11px] text-ink-deep hover:bg-sand-soft transition"
                          >
                            {pkg.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                          </button>
                          <button
                            onClick={() => handleToggleAvailable(pkg)}
                            className="rounded border border-border px-2 py-1 text-[11px] text-ink-deep hover:bg-sand-soft transition"
                          >
                            {pkg.isAvailable ? 'Disable' : 'Enable'}
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: FLIGHTS */}
        {activeTab === 'flights' && (
          <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-sand-soft/60 text-ink-soft uppercase text-[10px] font-semibold">
                <tr>
                  <th className="p-3.5">Flight No & Airline</th>
                  <th className="p-3.5">Route</th>
                  <th className="p-3.5">Date & Time</th>
                  <th className="p-3.5">Cabin & Baggage</th>
                  <th className="p-3.5">Adult Price</th>
                  <th className="p-3.5">Seats Left</th>
                  <th className="p-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {flights.map((f) => (
                  <tr key={f.id} className="hover:bg-sand-soft/30 transition">
                    <td className="p-3.5">
                      <p className="font-semibold text-emerald-deep">{f.flightNumber}</p>
                      <p className="text-[11px] text-ink-soft">{f.airline}</p>
                    </td>
                    <td className="p-3.5 text-ink-deep font-medium">
                      {f.departureCity} ({f.departureAirport}) → {f.arrivalCity} ({f.arrivalAirport})
                    </td>
                    <td className="p-3.5 text-ink-soft text-[11px]">
                      <p>{f.departureDate}</p>
                      <p>{f.departureTime || 'Flexible'}</p>
                    </td>
                    <td className="p-3.5 text-ink-soft text-[11px]">
                      <p className="font-medium text-ink-deep">{f.cabinClass}</p>
                      <p>{f.baggageAllowance}</p>
                    </td>
                    <td className="p-3.5 font-semibold text-emerald-deep">
                      PKR {f.adultPrice.toLocaleString()}
                    </td>
                    <td className="p-3.5 font-semibold text-ink-deep">
                      {f.availableSeats}
                    </td>
                    <td className="p-3.5">
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                        {f.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB: BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-sand-soft/60 text-ink-soft uppercase text-[10px] font-semibold">
                <tr>
                  <th className="p-3.5">Booking Ref & Date</th>
                  <th className="p-3.5">Customer</th>
                  <th className="p-3.5">Package / Details</th>
                  <th className="p-3.5">Travelers</th>
                  <th className="p-3.5">Total Amount</th>
                  <th className="p-3.5">Booking Status</th>
                  <th className="p-3.5">Payment</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-sand-soft/30 transition">
                    <td className="p-3.5">
                      <p className="font-semibold text-emerald-deep">{b.bookingReference}</p>
                      <p className="text-[10px] text-ink-soft">{new Date(b.createdAt).toLocaleDateString()}</p>
                    </td>
                    <td className="p-3.5">
                      <p className="font-semibold text-ink-deep">{b.customerName}</p>
                      <p className="text-[11px] text-ink-soft">{b.customerPhone}</p>
                      <p className="text-[10px] text-ink-soft">{b.customerEmail}</p>
                    </td>
                    <td className="p-3.5 text-[11px] text-ink-soft max-w-xs">
                      <p className="font-medium text-ink-deep">{b.package?.title || 'Flight Only'}</p>
                      {b.notes && <p className="italic text-[10px] text-amber-700">{b.notes}</p>}
                    </td>
                    <td className="p-3.5 text-[11px] text-ink-deep">
                      {b.numberOfAdults} Adults{b.numberOfChildren ? `, ${b.numberOfChildren} Ch` : ''}
                    </td>
                    <td className="p-3.5 font-bold text-emerald-deep">
                      PKR {b.totalAmount.toLocaleString()}
                    </td>
                    <td className="p-3.5">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                        b.bookingStatus === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                        b.bookingStatus === 'CANCELLED' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {b.bookingStatus}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                        b.paymentStatus === 'PAID' ? 'bg-green-100 text-green-800' : 'bg-zinc-100 text-zinc-700'
                      }`}>
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-1.5">
                      {b.bookingStatus !== 'CONFIRMED' && (
                        <button
                          onClick={() => handleUpdateBookingStatus(b.id, 'CONFIRMED', 'PAID')}
                          className="rounded bg-emerald-deep px-2 py-1 text-[10px] font-medium text-white hover:bg-emerald-royal transition"
                        >
                          Confirm
                        </button>
                      )}
                      {b.bookingStatus !== 'CANCELLED' && (
                        <button
                          onClick={() => handleUpdateBookingStatus(b.id, 'CANCELLED')}
                          className="rounded border border-red-200 px-2 py-1 text-[10px] font-medium text-red-600 hover:bg-red-50 transition"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB: HOTELS */}
        {activeTab === 'hotels' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hotels.map((h) => (
              <div key={h.id} className="rounded-xl border border-border bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-deep uppercase">
                    {h.city}
                  </span>
                  <span className="text-xs font-semibold text-gold-deep">★ {h.starRating}-Star</span>
                </div>
                <h3 className="mt-3 font-serif text-base font-bold text-emerald-deep">{h.name}</h3>
                <p className="mt-2 text-xs text-ink-soft">
                  {h.city === 'Makkah' ? h.distanceFromHaram : h.distanceFromMasjidNabawi}
                </p>
                {h.description && (
                  <p className="mt-2 text-[11px] text-ink-soft/80 line-clamp-2">{h.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB: AUDIT LOGS */}
        {activeTab === 'audit' && (
          <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-sand-soft/60 text-ink-soft uppercase text-[10px] font-semibold">
                <tr>
                  <th className="p-3.5">Timestamp</th>
                  <th className="p-3.5">User</th>
                  <th className="p-3.5">Action</th>
                  <th className="p-3.5">Entity</th>
                  <th className="p-3.5">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-sand-soft/30 transition">
                    <td className="p-3.5 text-ink-soft text-[11px]">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="p-3.5 font-medium text-ink-deep">
                      {log.user?.name || log.userName || 'System'}
                    </td>
                    <td className="p-3.5 font-semibold text-emerald-deep">
                      {log.action}
                    </td>
                    <td className="p-3.5 text-[11px] text-ink-soft">
                      {log.entityType} ({log.entityId})
                    </td>
                    <td className="p-3.5 text-xs text-ink-deep">
                      {log.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* DYNAMIC PRICING QUICK EDIT MODAL */}
      {editingPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-white p-6 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-emerald-deep">
                  Edit Package Pricing
                </h3>
                <p className="text-xs text-ink-soft">{editingPackage.title}</p>
              </div>
              <button
                onClick={() => setEditingPackage(null)}
                className="rounded-lg p-1 text-ink-soft hover:bg-sand-soft"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSavePrice} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-deep">
                    Base Package Price (PKR)
                  </label>
                  <input
                    type="number"
                    required
                    value={priceForm.basePrice}
                    onChange={(e) => setPriceForm({ ...priceForm, basePrice: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-emerald-royal focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-deep">
                    Quad Sharing Price (PKR)
                  </label>
                  <input
                    type="number"
                    value={priceForm.quadRoomPrice}
                    onChange={(e) => setPriceForm({ ...priceForm, quadRoomPrice: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-emerald-royal focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-deep">
                    Triple Sharing Price (PKR)
                  </label>
                  <input
                    type="number"
                    value={priceForm.tripleRoomPrice}
                    onChange={(e) => setPriceForm({ ...priceForm, tripleRoomPrice: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-emerald-royal focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-deep">
                    Double Sharing Price (PKR)
                  </label>
                  <input
                    type="number"
                    value={priceForm.doubleRoomPrice}
                    onChange={(e) => setPriceForm({ ...priceForm, doubleRoomPrice: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-emerald-royal focus:outline-none"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-ink-deep">
                    Economy Sharing Price (PKR)
                  </label>
                  <input
                    type="number"
                    value={priceForm.sharingRoomPrice}
                    onChange={(e) => setPriceForm({ ...priceForm, sharingRoomPrice: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-emerald-royal focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => setEditingPackage(null)}
                  className="rounded-lg border border-border px-4 py-2 text-xs font-semibold text-ink-soft hover:bg-sand-soft transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPrice}
                  className="rounded-lg bg-emerald-deep px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-royal transition disabled:opacity-50"
                >
                  {savingPrice ? 'Saving to Database...' : 'Save & Publish Live'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
