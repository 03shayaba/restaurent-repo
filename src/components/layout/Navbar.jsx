import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Offers', to: '/offers' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { settings } = useRestaurant();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.restaurantName}, I would like to book a table or place an order.`
  );

  // Keep header transparent on scroll (subtle dark glass only when scrolled or on light subpages so white text stays readable)
  const glassOnLight = scrolled || pathname !== '/';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 text-white ${
        glassOnLight
          ? 'bg-[#1f0706]/95 backdrop-blur-md py-3 border-b border-white/10 shadow-sm'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-2">
        {/* Brand Logo + Wordmark */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <img
            src="/logo2.png"
            alt={settings.restaurantName}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-md object-contain shrink-0"
          />
          <span className="block font-display text-sm sm:text-xl font-semibold tracking-tight leading-none text-white drop-shadow-xs truncate">
            {settings.restaurantName}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-[13px] tracking-wide font-medium transition-colors ${
                  isActive
                    ? 'text-red-400 underline underline-offset-8 decoration-2 decoration-red-500'
                    : 'text-white/90 hover:text-red-400'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Red CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.14em] font-semibold px-5 py-2.5 rounded-md bg-red-700 hover:bg-red-600 text-white shadow-sm transition-colors"
          >
            Reserve / Order
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          className="lg:hidden p-2 -mr-2 text-white"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-stone-950/90 backdrop-blur-md text-white border-t border-white/10 px-5 py-5 space-y-1 shadow-xl">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block py-2.5 text-base font-medium border-b border-white/10 ${
                  isActive ? 'text-red-400' : 'text-stone-200'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="block text-center bg-red-700 hover:bg-red-600 text-white text-sm font-semibold py-3 rounded-md"
            >
              Reserve a Table on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
