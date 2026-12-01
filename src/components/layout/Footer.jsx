import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Offers', to: '/offers' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const { settings } = useRestaurant();

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.restaurantName}, I'd like to inquire about dining or a celebration.`
  );

  return (
    <footer className="bg-[#FAF6F2] text-stone-700 border-t border-red-200/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        {/* Top Row: Brand + Horizontal Navigation */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-stone-200/80">
          <div className="flex items-center gap-3.5">
            <img
              src="/logo2.png"
              alt={settings.restaurantName}
              className="w-12 h-12 rounded-md object-contain shrink-0 shadow-xs"
            />
            <div>
              <span className="block font-sans text-lg font-bold text-stone-900 leading-snug">
                {settings.restaurantName}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-red-700 font-semibold">
                Mango Orchard • 100+ Trees • Ram Pur, Bihar
              </span>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-medium">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-stone-700 hover:text-red-700 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Middle Row: 3 Balanced Columns */}
        <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* About & WhatsApp */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-red-700 font-bold mb-3">
              Exotic Cuisines &amp; Celebrations
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Serving Indian, Chinese, Mughlai, Tandooris, and Sweets. Ideal for families &amp; kids with spaces for Birthdays, Anniversaries, and Destination Marriages.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white text-xs uppercase tracking-wider font-semibold px-5 py-2.5 rounded-full shadow-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Book on WhatsApp
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-red-700 font-bold mb-3">
              Opening Hours
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-600">
              {settings.openingHours.map((slot) => (
                <li
                  key={slot.days}
                  className="flex justify-between gap-4 border-b border-stone-200/80 pb-2"
                >
                  <span className="text-stone-700">{slot.days}</span>
                  <span className="text-stone-900 font-semibold">{slot.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-red-700 font-bold mb-3">
              Contact &amp; Delivery
            </h3>
            <ul className="space-y-3 text-sm text-stone-600">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-700 shrink-0" />
                <a
                  href={`tel:${settings.phone}`}
                  className="hover:text-red-700 font-semibold text-stone-900 transition-colors"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-700 shrink-0" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-red-700 break-all transition-colors"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Designed & Developed Credit */}
        <div className="mt-10 border-t border-stone-200/80 pt-6 text-center text-xs text-stone-500">
          Designed &amp; Developed by{' '}
          <a
            href="https://bhoomitechzone.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-red-700 hover:text-red-800 hover:underline transition-colors"
          >
            Bhoomi Techzone Pvt. Ltd.
          </a>
        </div>
      </div>
    </footer>
  );
}
