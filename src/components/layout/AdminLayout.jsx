import { useState } from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  UtensilsCrossed,
  Tag,
  Images,
  MessageSquare,
  Settings,
  ExternalLink,
  LogOut,
  Lock,
  Menu,
  X,
  RotateCcw,
} from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/menu', label: 'Menu Items', icon: UtensilsCrossed },
  { to: '/admin/offers', label: 'Special Offers', icon: Tag },
  { to: '/admin/gallery', label: 'Gallery', icon: Images },
  { to: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
  { to: '/admin/settings', label: 'Site Settings', icon: Settings },
];

export default function AdminLayout() {
  const {
    settings,
    isAdminAuthed,
    setIsAdminAuthed,
    inquiries,
    resetAllData,
  } = useRestaurant();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingCount = inquiries.filter((i) => i.status === 'Pending').length;

  const handleLogin = (e) => {
    e.preventDefault();
    if (pin.trim() === 'admin123') {
      setIsAdminAuthed(true);
      setError('');
    } else {
      setError('Invalid passcode. Use demo passcode: admin123');
    }
  };

  if (!isAdminAuthed) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-3xl bg-stone-900 border border-stone-800 p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-11 h-11 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400">
              <Lock className="w-5 h-5" />
            </span>
            <div>
              <h1 className="font-display text-2xl text-white font-semibold">
                Admin Portal
              </h1>
              <p className="text-xs text-stone-400">{settings.restaurantName}</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">
                Admin Passcode
              </label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter passcode (admin123)"
                className="w-full rounded-xl bg-stone-950 border border-stone-700 text-white px-4 py-3 text-sm focus:outline-none focus:border-amber-500"
              />
              {error && <p className="text-xs text-rose-400 mt-2">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm py-3 transition-colors cursor-pointer"
            >
              Sign In to Admin Panel
            </button>

            <button
              type="button"
              onClick={() => {
                setPin('admin123');
                setIsAdminAuthed(true);
              }}
              className="w-full rounded-full border border-stone-700 hover:border-stone-500 text-stone-300 text-xs font-medium py-2.5 transition-colors cursor-pointer"
            >
              Quick Demo Login (admin123)
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-stone-800 text-center">
            <Link
              to="/"
              className="text-xs text-amber-400 hover:text-amber-300 inline-flex items-center gap-1.5"
            >
              ← Back to Live Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-stone-950/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-stone-950 text-stone-300 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo2.png"
              alt={settings.restaurantName}
              className="w-9 h-9 rounded-md object-contain shrink-0"
            />
            <div>
              <span className="block font-display text-white font-semibold leading-none">
                {settings.restaurantName}
              </span>
              <span className="text-[11px] text-stone-400">Admin Panel</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-stone-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-500 text-stone-950 font-semibold'
                      : 'text-stone-300 hover:bg-stone-900 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.to === '/admin/inquiries' && pendingCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-500 text-white">
                    {pendingCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-stone-800 space-y-2">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 w-full rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-semibold py-2.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all menu, offers, gallery, and settings to defaults?')) {
                resetAllData();
              }
            }}
            className="flex items-center justify-center gap-2 w-full rounded-xl border border-stone-800 hover:border-stone-700 text-stone-400 hover:text-stone-200 text-xs py-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
          <button
            type="button"
            onClick={() => setIsAdminAuthed(false)}
            className="flex items-center justify-center gap-2 w-full rounded-xl text-rose-400 hover:bg-rose-950/40 text-xs font-medium py-2 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-stone-200 px-4 sm:px-8 py-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100"
          >
            <Menu className="w-5 h-5" />
          </button>
          <p className="text-xs sm:text-sm text-stone-500">
            Changes made here update the live restaurant website immediately.
          </p>
          <Link
            to="/"
            className="text-xs font-semibold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1"
          >
            Live Site <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

